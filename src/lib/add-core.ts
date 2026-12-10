import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { AddResult } from '@/app/add/actions';
import { buildEntry, buildIndexLine, buildQueueLine, findInIndex, normalizeUrl, slugify } from '@/lib/add-entry';
import { getEntries } from '@/lib/entries';
import { branchExists, fileExists, openEntryPr, readIndex } from '@/lib/github-pr';
import { fetchPreview } from '@/lib/link-preview';
import { pageIsBlocked } from '@/lib/link-safety';
import type { Picks } from '@/lib/suggest-tags';

/* Entry creation shared by the website's Add chat and the Slack modal. Callers check the link first. */

export const dryRun = () => process.env.INSPO_ADD_DRY_RUN === '1';

export const loadIndex = async () => {
    if (dryRun()) {
        return { text: readFileSync(join(process.cwd(), 'library', 'index.md'), 'utf8'), sha: '' };
    }
    return readIndex();
};

export const duplicate = (existing: string, url: string) => {
    let slug: string | undefined;
    try {
        const target = normalizeUrl(url);
        slug = getEntries().find((e) => e.url && normalizeUrl(e.url) === target)?.slug;
    } catch {
        // Entry files not readable here (newer than this deploy): link to the Library page instead.
    }
    return { status: 'duplicate' as const, existing, slug };
};

export const fail = (message = 'Stuck at the front desk. Try again later.') => ({ status: 'error' as const, message });

export const clean = (s: unknown, max: number) =>
    String(s ?? '')
        .replace(/[\u0000-\u001f\u007f]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, max);

export const list = (v: unknown) =>
    (Array.isArray(v) ? v : [])
        .map((x) => String(x).trim())
        .filter((x) => /^[\w.+-]{1,40}$/.test(x))
        .slice(0, 6);

export type NewLink = { title: string; note: string; picks: Picks; extra: Picks };

/** Opens the PR for one link. `safe` is the parsed link that already passed checkLink. */
export async function createEntry(safe: URL, c: NewLink): Promise<AddResult> {
    try {
        const url = safe.toString();
        const index = await loadIndex();
        const existing = findInIndex(index.text, url);
        if (existing) return duplicate(existing, url);

        // Read the page again on the server: the summary comes from the page, never from the browser.
        const p = await fetchPreview(safe);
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
