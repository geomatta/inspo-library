import type { Picks } from './suggest-tags';

const TRACKING = /^(utm_.+|fbclid|gclid|ref|ref_src|mc_cid|mc_eid|igshid)$/i;

/** Same rule as the Slack intake: ignore a trailing slash, tracking parameters and case of the host. */
export const normalizeUrl = (raw: string) => {
    try {
        const u = new URL(raw);
        u.hostname = u.hostname.toLowerCase();
        for (const key of [...u.searchParams.keys()]) if (TRACKING.test(key)) u.searchParams.delete(key);
        return u.toString().replace(/\/(?=$|[?#])/, '');
    } catch {
        return raw.trim();
    }
};

export const slugify = (title: string) =>
    title
        .toLowerCase()
        .normalize('NFKD')
        .replace(/[^\w\s-]/g, '')
        .trim()
        .replace(/[\s_]+/g, '-')
        .replace(/-+/g, '-')
        .slice(0, 60)
        .replace(/^-|-$/g, '') || 'link';

const clean = (s: string) => s.replace(/[\r\n|]+/g, ' ').replace(/\s+/g, ' ').trim();

export type NewEntry = {
    title: string;
    url: string;
    date: string; // YYYY-MM-DD
    picks: Picks;
    summary: string;
    note: string;
};

/** library/entries/<slug>.md in the template of references/add.md, flagged for enrichment. */
export const buildEntry = (e: NewEntry) => {
    const p = e.picks;
    const what = clean(e.summary) || 'No description was found on the page.';
    const note = clean(e.note);
    // A tag line with no value is left out: the entry parsers read the next line into an empty value.
    const tagLines = (['Kind', 'Field', 'Purpose', 'Topic'] as const)
        .map((k) => [k, p[k.toLowerCase() as keyof Picks]] as const)
        .filter(([, v]) => v.length > 0)
        .map(([k, v]) => `- ${k}: ${v.join(', ')}
`)
        .join('');
    return `# ${clean(e.title)}

- URL: ${e.url}
- Added: ${e.date}
${tagLines}- Status: needs-enrichment

## What it is

${what}${note ? `\n\nNote from the person who added it: ${note}` : ''}

Added from the website. This text comes from the page's own description; the full write-up is pending.

## Why it is good

Pending enrichment.

## Technique

Pending enrichment.

## When to use it

Pending enrichment.

## Related

none

## Linked component

none
`;
};

/** One line of library/index.md: title | link | kind | field | purpose | topic; tech tags. */
export const buildIndexLine = (e: NewEntry) => {
    const p = e.picks;
    return `${clean(e.title)} | ${e.url} | ${p.kind.join(', ')} | ${p.field.join(', ')} | ${p.purpose.join(', ')} | ${p.topic.join(', ')}`;
};

/** One line of library/build-queue.md: title | source | entry file | added date | via. */
export const buildQueueLine = (e: { title: string; url: string; slug: string; date: string; via: 'web' | 'slack' }) =>
    `${clean(e.title)} | ${e.url} | library/entries/${e.slug}.md | added ${e.date} | via ${e.via}`;

/** Finds a link in the text of library/index.md. Returns the title of the existing entry. */
export const findInIndex = (indexText: string, url: string) => {
    const target = normalizeUrl(url);
    for (const line of indexText.split('\n')) {
        const cells = line.split('|').map((c) => c.trim());
        if (cells.length >= 6 && normalizeUrl(cells[1]) === target) return cells[0];
    }
    return null;
};
