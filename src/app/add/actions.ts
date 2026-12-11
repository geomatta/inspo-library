'use server';

import { headers } from 'next/headers';
import { findInIndex } from '@/lib/add-entry';
import { createEntry, duplicate, dryRun, fail, loadIndex } from '@/lib/add-core';
import { webPrState } from '@/lib/github-pr';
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
    if (c.website) return { status: 'error', message: 'Stuck at the front desk. Try again later.' }; // honeypot
    if (limited(`${kind}:${await clientKey()}`, kind === 'preview' ? 20 : 5)) {
        return { status: 'error', message: 'Too many tries. Wait an hour and try again.' };
    }
    return null;
};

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

export async function addLink(
    c: Common & { title: string; note: string; picks: Picks; extra: Picks },
): Promise<AddResult> {
    const blocked = await gate(c, 'add');
    if (blocked) return blocked;
    const safe = checkLink(c.url);
    if (!safe.ok) return { status: 'refused' };
    return createEntry(safe.url, c);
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
