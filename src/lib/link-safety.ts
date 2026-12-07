/**
 * Rule-based safety check for a submitted link. No network, no logging.
 * A refused link is never stored, logged or turned into a PR: the caller shows a generic message only.
 */

const SHORTENERS = new Set([
    'bit.ly',
    't.co',
    'tinyurl.com',
    'goo.gl',
    'ow.ly',
    'is.gd',
    'buff.ly',
    'cutt.ly',
    'rb.gy',
    'shorturl.at',
]);

const BRANDS = [
    'paypal',
    'google',
    'apple',
    'microsoft',
    'amazon',
    'github',
    'vercel',
    'figma',
    'netflix',
    'instagram',
    'facebook',
    'linkedin',
    'slack',
    'notion',
    'dropbox',
    'anthropic',
    'openai',
];

// Words that, next to a brand in a host name, point to a phishing page.
const TRAPS = ['login', 'signin', 'verify', 'secure', 'account', 'support', 'update', 'wallet'];

// Adult and illegal content terms in the host name. Page text is checked again after the fetch.
const BLOCKED_TERMS = ['porn', 'xxx', 'xvideos', 'nsfw', 'hentai', 'escort', 'onlyfans'];

const BLOCKED_TLDS = new Set(['zip', 'mov', 'xxx', 'adult', 'porn', 'sex']);

export type SafetyResult = { ok: true; url: URL } | { ok: false };

const isIp = (host: string) => /^\d{1,3}(\.\d{1,3}){3}$/.test(host) || host.includes(':');

/** Registrable-ish name: the label before the last dot ("a.b.example.com" gives "example"). */
const sld = (host: string) => host.split('.').slice(-2, -1)[0] ?? host;

/** Text from a fetched page that makes the link unsuitable. */
export const pageIsBlocked = (text: string) => {
    const t = text.toLowerCase();
    return BLOCKED_TERMS.some((w) => new RegExp(`\\b${w}\\b`).test(t));
};

export const checkLink = (raw: string): SafetyResult => {
    let url: URL;
    try {
        url = new URL(raw.trim());
    } catch {
        return { ok: false };
    }
    if (url.protocol !== 'https:') return { ok: false };
    if (url.username || url.password || raw.length > 2048) return { ok: false };
    const host = url.hostname.toLowerCase();
    if (!host.includes('.') || isIp(host)) return { ok: false };
    if (/(^|\.)(localhost|local|internal|lan|home|corp)$/.test(host)) return { ok: false };
    if (SHORTENERS.has(host)) return { ok: false };
    if (BLOCKED_TLDS.has(host.split('.').pop() ?? '')) return { ok: false };
    if (host.includes('xn--')) return { ok: false }; // punycode lookalikes
    if (BLOCKED_TERMS.some((w) => host.includes(w))) return { ok: false };

    const name = sld(host);
    for (const brand of BRANDS) {
        const isBrand = name === brand;
        const lookalike = !isBrand && name.length >= 5 && name.length === brand.length && editDistanceOne(name, brand);
        const trap = !isBrand && name.includes(brand) && TRAPS.some((t) => host.includes(t));
        if (lookalike || trap) return { ok: false };
    }
    return { ok: true, url };
};

/** True when a and b differ by exactly one substitution, insertion or swap (same length case only). */
function editDistanceOne(a: string, b: string) {
    let diff = 0;
    for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) diff++;
    if (diff === 1) return true;
    // one adjacent swap
    for (let i = 0; i < a.length - 1; i++) {
        if (a[i] !== b[i] && a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2)) {
            return a.slice(0, i) === b.slice(0, i);
        }
    }
    return false;
}
