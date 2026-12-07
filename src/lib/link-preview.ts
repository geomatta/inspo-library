import { lookup as dnsLookup } from 'node:dns';
import { request } from 'node:https';
import { isIP } from 'node:net';

export type Preview =
    | {
          status: 'ok';
          finalUrl: string;
          title: string;
          description: string;
          image: string;
          ogType: string;
          text: string;
      }
    | { status: 'gated' | 'unreachable' };

const MAX_BYTES = 1_000_000;
const MAX_REDIRECTS = 3;
const TIMEOUT_MS = 6000;

/** True for loopback, private, link-local and other non-public addresses (IPv4 and IPv6). */
const isPrivate = (ip: string): boolean => {
    if (isIP(ip) === 6) {
        const l = ip.toLowerCase();
        if (l === '::1' || l === '::' || l.startsWith('fe8') || l.startsWith('fe9') || l.startsWith('fea') || l.startsWith('feb')) return true;
        if (l.startsWith('fc') || l.startsWith('fd')) return true;
        const mapped = l.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/);
        return mapped ? isPrivate(mapped[1]) : false;
    }
    const [a, b] = ip.split('.').map(Number);
    return (
        a === 0 ||
        a === 10 ||
        a === 127 ||
        (a === 100 && b >= 64 && b <= 127) ||
        (a === 169 && b === 254) ||
        (a === 172 && b >= 16 && b <= 31) ||
        (a === 192 && b === 168) ||
        (a === 192 && b === 0) ||
        a >= 224
    );
};

/** DNS lookup that refuses non-public addresses, checked at connect time (no rebinding gap). */
const safeLookup: typeof dnsLookup = ((host: string, options: unknown, cb: unknown) => {
    const done = (typeof options === 'function' ? options : cb) as (
        err: Error | null,
        address?: string | { address: string; family: number }[],
        family?: number,
    ) => void;
    const wantAll = typeof options === 'object' && options !== null && (options as { all?: boolean }).all;
    dnsLookup(host, { all: true }, (err, addresses) => {
        if (err) return done(err);
        if (addresses.length === 0 || addresses.some((a) => isPrivate(a.address))) {
            return done(new Error('blocked_address'));
        }
        return wantAll ? done(null, addresses) : done(null, addresses[0].address, addresses[0].family);
    });
}) as typeof dnsLookup;

type Raw = { status: number; headers: Record<string, string | string[] | undefined>; body: string };

const get = (url: URL): Promise<Raw> =>
    new Promise((resolve, reject) => {
        const req = request(
            url,
            {
                method: 'GET',
                lookup: safeLookup,
                timeout: TIMEOUT_MS,
                headers: {
                    'user-agent': 'InspoLibraryBot/1.0 (link preview for a personal library)',
                    accept: 'text/html,application/xhtml+xml',
                    'accept-encoding': 'identity',
                },
            },
            (res) => {
                const chunks: Buffer[] = [];
                let size = 0;
                res.on('data', (c: Buffer) => {
                    size += c.length;
                    if (size > MAX_BYTES) {
                        res.destroy();
                        return;
                    }
                    chunks.push(c);
                });
                const finish = () =>
                    resolve({
                        status: res.statusCode ?? 0,
                        headers: res.headers,
                        body: Buffer.concat(chunks).toString('utf8'),
                    });
                res.on('end', finish);
                res.on('close', finish);
                res.on('error', reject);
            },
        );
        req.on('timeout', () => req.destroy(new Error('timeout')));
        req.on('error', reject);
        req.end();
    });

const decode = (s: string) =>
    s
        .replace(/&amp;/g, '&')
        .replace(/&quot;/g, '"')
        .replace(/&#0?39;|&apos;/g, "'")
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/\s+/g, ' ')
        .trim();

const meta = (html: string, key: string) => {
    for (const tag of html.match(/<meta\b[^>]*>/gi) ?? []) {
        const k = tag.match(/\b(?:property|name)\s*=\s*["']([^"']+)["']/i)?.[1]?.toLowerCase();
        if (k === key) return decode(tag.match(/\bcontent\s*=\s*["']([^"']*)["']/i)?.[1] ?? '');
    }
    return '';
};

const LOGIN_WALL = /(just a moment|access denied|log ?in|sign ?in|attention required|are you a robot|verify you are human)/i;

/** Fetches a page and reads its title, description and image. Never follows a link to a private address. */
export const fetchPreview = async (start: URL): Promise<Preview> => {
    let url = start;
    try {
        for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
            const res = await get(url);
            const loc = res.headers.location;
            if (res.status >= 300 && res.status < 400 && typeof loc === 'string') {
                const next = new URL(loc, url);
                if (next.protocol !== 'https:') return { status: 'unreachable' };
                url = next;
                continue;
            }
            if (res.status === 401 || res.status === 403 || res.status === 429) return { status: 'gated' };
            if (res.status >= 400 || res.status === 0) return { status: 'unreachable' };
            const type = String(res.headers['content-type'] ?? '');
            if (!/html/i.test(type)) return { status: 'gated' };

            const head = res.body.slice(0, 200_000);
            const title =
                meta(head, 'og:title') || decode(head.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? '');
            const description = meta(head, 'og:description') || meta(head, 'description');
            if (!title || (LOGIN_WALL.test(title) && !description)) return { status: 'gated' };
            const image = meta(head, 'og:image');
            const headings = [...res.body.matchAll(/<h[12][^>]*>([\s\S]*?)<\/h[12]>/gi)]
                .slice(0, 6)
                // [^<>] stops at the next "<", so a page full of unclosed "<" cannot cause backtracking.
                .map((m) => decode(m[1].replace(/<[^<>]*>/g, '')))
                .join(' ');
            return {
                status: 'ok',
                finalUrl: url.toString(),
                title: title.slice(0, 160),
                description: description.slice(0, 400),
                image: /^https:\/\//.test(image) ? image : '',
                ogType: meta(head, 'og:type'),
                text: `${title} ${description} ${headings}`.slice(0, 1500),
            };
        }
        return { status: 'unreachable' };
    } catch {
        return { status: 'unreachable' };
    }
};
