'use server';

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { headers } from 'next/headers';
import { buildEntry, buildIndexLine, buildQueueLine, findInIndex, normalizeUrl, slugify } from '@/lib/add-entry';
import { getEntries } from '@/lib/entries';
import { branchExists, fileExists, openEntryPr, readIndex, webPrState } from '@/lib/github-pr';
import { checkLink, pageIsBlocked } from '@/lib/link-safety';
import { fetchPreview } from '@/lib/link-preview';
import type { Picks } from '@/lib/suggest-tags';

/*
 * Server actions for the Add page. Rules:
 * - Nothing about a refused link is stored or logged: no console output, no PR, no file.
 * - Abuse guard: a honeypot field and a per-IP rate limit. There is no access code for now.
 * - INSPO_ADD_DRY_RUN=1 skips GitHub: duplicates are checked against the local index and the
 *   would-be files are returned instead of a PR.
 */

export type PreviewResult =
    | {
          status: 'ok' | 'gated';
          url: string;
          title: string;
          description: string;
          image: string;
          host: string;
          path: string;
          ogType: string;
          text: string;
      }
    | Duplicate
    | { status: 'refused' }
    | { status: 'error'; message: string };

/** slug is set when the entry is in this deploy, so the chat can link straight to its card. */
type Duplicate = { status: 'duplicate'; existing: string; slug?: string };

export type AddResult =
    | { status: 'added'; prUrl: string; pr: number; slug: string; autoMerge: boolean }
    | { status: 'dry-run'; slug: string; entry: string; indexLine: string }
    | Duplicate
    | { status: 'refused' }
    | { status: 'error'; message: string };

type Common = { url: string; website: string };

const dryRun = () => process.env.INSPO_ADD_DRY_RUN === '1';

// Best-effort rate limit per server instance: enough to slow a script, not a guarantee.
const hits = new Map<string, number[]>();
const limited = (key: string, max: number) => {
    const now = Date.now();
    const recent = (hits.get(key) ?? []).filter((t) => now - t < 3_600_000);
    recent.push(now);
    hits.set(key, recent);
    return recent.length > max;
};

const clientKey = async () => {
    const h = await headers();
    return (h.get('x-forwarded-for') ?? 'local').split(',')[0].trim();
};

/** Gate shared by both actions. Returns an error result, or null when the caller may continue. */
const gate = async (c: Common, kind: 'preview' | 'add'): Promise<{ status: 'error'; message: string } | null> => {
    if (c.website) return { status: 'error', message: 'Something went wrong. Try again later.' }; // honeypot
    if (limited(`${kind}:${await clientKey()}`, kind === 'preview' ? 20 : 5)) {
        return { status: 'error', message: 'Too many tries. Wait an hour and try again.' };
    }
    return null;
};

const loadIndex = async () => {
    if (dryRun()) {
        return { text: readFileSync(join(process.cwd(), 'library', 'index.md'), 'utf8'), sha: '' };
    }
    return readIndex();
};

const duplicate = (existing: string, url: string): Duplicate => {
    let slug: string | undefined;
    try {
        const target = normalizeUrl(url);
        slug = getEntries().find((e) => e.url && normalizeUrl(e.url) === target)?.slug;
    } catch {
        // Entry files not readable here (newer than this deploy): link to the Library page instead.
    }
    return { status: 'duplicate', existing, slug };
};

const fail = (message = 'Something went wrong. Try again later.') => ({ status: 'error' as const, message });

export async function previewLink(c: Common): Promise<PreviewResult> {
    const blocked = await gate(c, 'preview');
    if (blocked) return blocked;
    const safe = checkLink(c.url);
    if (!safe.ok) return { status: 'refused' };
    try {
        const existing = findInIndex((await loadIndex()).text, safe.url.toString());
        if (existing) return duplicate(existing, safe.url.toString());
        const p = await fetchPreview(safe.url);
        const base = { url: safe.url.toString(), host: safe.url.hostname, path: safe.url.pathname };
        if (p.status === 'ok') {
            if (pageIsBlocked(p.text)) return { status: 'refused' };
            return {
                ...base,
                status: 'ok',
                url: p.finalUrl,
                title: p.title,
                description: p.description,
                image: p.image,
                ogType: p.ogType,
                text: p.text,
            };
        }
        return {
            ...base,
            status: 'gated',
            title: '',
            description: '',
            image: '',
            ogType: '',
            text: '',
        };
    } catch {
        return fail();
    }
}

const clean = (s: unknown, max: number) =>
    String(s ?? '')
        .replace(/[\u0000-\u001f\u007f]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, max);

const list = (v: unknown) =>
    (Array.isArray(v) ? v : [])
        .map((x) => String(x).trim())
        .filter((x) => /^[\w.+-]{1,40}$/.test(x))
        .slice(0, 6);

export async function addLink(
    c: Common & { title: string; note: string; picks: Picks; extra: Picks },
): Promise<AddResult> {
    const blocked = await gate(c, 'add');
    if (blocked) return blocked;
    const safe = checkLink(c.url);
    if (!safe.ok) return { status: 'refused' };
    try {
        const url = safe.url.toString();
        const index = await loadIndex();
        const existing = findInIndex(index.text, url);
        if (existing) return duplicate(existing, url);

        // Read the page again on the server: the summary comes from the page, never from the browser.
        const p = await fetchPreview(safe.url);
        if (p.status === 'ok' && pageIsBlocked(p.text)) return { status: 'refused' };
        const note = clean(c.note, 400);
        const title = clean(c.title, 160) || (p.status === 'ok' ? p.title : '');
        if (!title) return fail('Add a title first.');
        if (pageIsBlocked(`${title} ${note}`)) return { status: 'refused' };
        if (p.status !== 'ok' && !note) return fail('Add a short note about what this link is.');

        const picks: Picks = {
            kind: list(c.picks?.kind),
            field: list(c.picks?.field),
            purpose: list(c.picks?.purpose),
            topic: list(c.picks?.topic),
        };
        const extra = {
            kind: list(c.extra?.kind),
            field: list(c.extra?.field),
            purpose: list(c.extra?.purpose),
            topic: list(c.extra?.topic),
        };
        if (picks.kind.length + extra.kind.length === 0) return fail('Pick a Type first.');
        // A resource is something to use; an inspiration site is only to look at.
        if (picks.purpose.length + extra.purpose.length === 0) {
            if (picks.kind.includes('resource')) picks.purpose = ['usable'];
            else if (picks.kind.includes('inspiration')) picks.purpose = ['inspiration'];
        }
        // Own values go on a Proposed line so the library owner can judge them (taxonomy.md rules).
        const proposed = (Object.keys(extra) as (keyof Picks)[])
            .flatMap((k) => extra[k].map((v) => `- Proposed: ${k}: ${v}\n`))
            .join('');

        const entry: Parameters<typeof buildEntry>[0] = {
            title,
            url,
            date: new Date().toISOString().slice(0, 10),
            picks,
            summary: p.status === 'ok' ? p.description : '',
            note,
        };
        let slug = slugify(title);
        let markdown = buildEntry(entry).replace('- Status: needs-enrichment', `${proposed}- Status: needs-enrichment`);
        const indexLine = buildIndexLine(entry);

        if (dryRun()) return { status: 'dry-run', slug, entry: markdown, indexLine };

        if (await fileExists(`library/entries/${slug}.md`)) slug = `${slug}-${entry.date.replaceAll('-', '')}`;
        if (await branchExists(`web/${slug}`)) {
            return { status: 'duplicate', existing: title };
        }
        markdown = markdown.trim() + '\n';
        // Rebuild picks join the build queue in the same PR (library/build-queue.md).
        const queueLine = picks.purpose.includes('buildable')
            ? buildQueueLine({ title, url, slug, date: entry.date, via: 'web' })
            : undefined;
        const pr = await openEntryPr({
            slug,
            title,
            entryMarkdown: markdown,
            indexText: index.text,
            indexSha: index.sha,
            indexLine,
            queueLine,
        });
        return { status: 'added', slug, ...pr };
    } catch {
        return fail();
    }
}

/**
 * Where a web add is, for the "on the shelf" toast:
 * cataloguing (PR open) → shelving (merged into content, waiting for main and the deploy) → live.
 * live = the slug is in the production search index, so the card really exists on the site.
 */
export type AddStage = 'cataloguing' | 'shelving' | 'live' | 'failed';

const productionHost = () => process.env.VERCEL_PROJECT_PRODUCTION_URL;

const isLive = async (slug: string) => {
    const host = productionHost();
    if (!host) return false;
    try {
        const res = await fetch(`https://${host}/search-index.json?t=${Date.now()}`, { cache: 'no-store' });
        if (!res.ok) return false;
        const records = (await res.json()) as { id?: string }[];
        return Array.isArray(records) && records.some((r) => r.id === slug);
    } catch {
        return false;
    }
};

export async function addStatus(q: { pr: number; slug: string; startedAt: number }): Promise<{ stage: AddStage }> {
    if (limited(`status:${await clientKey()}`, 240)) return { stage: 'cataloguing' };
    const slug = String(q.slug ?? '');
    if (!/^[a-z0-9-]{1,80}$/.test(slug)) return { stage: 'failed' };
    // Dry run: walk through the stages in about 15 seconds, for local testing.
    if (dryRun()) {
        const s = (Date.now() - Number(q.startedAt)) / 1000;
        return { stage: s < 5 ? 'cataloguing' : s < 15 ? 'shelving' : 'live' };
    }
    const pr = Number(q.pr);
    if (!Number.isInteger(pr) || pr < 1) return { stage: 'failed' };
    try {
        const state = await webPrState(pr);
        if (!state) return { stage: 'failed' };
        if (state.open) return { stage: 'cataloguing' };
        if (!state.merged) return { stage: 'failed' };
        return { stage: (await isLive(slug)) ? 'live' : 'shelving' };
    } catch {
        // A GitHub hiccup is not a failure: the watcher asks again.
        return { stage: 'cataloguing' };
    }
}
