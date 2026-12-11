import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export type Entry = {
    slug: string;
    title: string;
    url: string;
    added: string;
    kinds: string[];
    fields: string[];
    purposes: string[];
    topics: string[];
    techTags: string[];
    license: string;
    /** Screenshot path under /public, for inspiration cards. */
    image: string;
    summary: string;
    /** Every "## " section in file order; empty ones ("none") are left out. */
    sections: { title: string; body: string }[];
};

const dir = join(process.cwd(), 'library', 'entries');

const field = (text: string, name: string) =>
    text.match(new RegExp(`^- ${name}:[ \\t]*(.+)$`, 'm'))?.[1].trim() ?? '';

const list = (value: string) =>
    value
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

/** Reads every library/entries/*.md file. Entries are the source of truth. */
export const getEntries = (): Entry[] =>
    readdirSync(dir)
        .filter((f) => f.endsWith('.md'))
        .map((file) => {
            const text = readFileSync(join(dir, file), 'utf8');
            const summary =
                text
                    .split('## What it is')[1]
                    ?.split('\n## ')[0]
                    .trim()
                    .split(/\n[ \t]*\n/)[0] ?? '';
            return {
                slug: file.replace(/\.md$/, ''),
                title: (text.match(/^# (.+)$/m)?.[1].trim() ?? file).replaceAll('`', ''),
                url: field(text, 'URL'),
                added: field(text, 'Added'),
                kinds: list(field(text, 'Kind')),
                fields: list(field(text, 'Field')),
                purposes: list(field(text, 'Purpose')),
                topics: list(field(text, 'Topic')),
                techTags: list(field(text, 'Tech tags')),
                license: field(text, 'License'),
                image: field(text, 'Image'),
                summary: summary.replaceAll('`', ''),
                sections: text
                    .split('\n## ')
                    .slice(1)
                    .map((chunk) => {
                        const [head, ...rest] = chunk.split('\n');
                        return { title: head.trim(), body: rest.join('\n').trim().replaceAll('`', '') };
                    })
                    .filter((s) => s.body && !/^(-\s*)?none\b\.?/i.test(s.body)),
            };
        })
        .sort((a, b) => b.added.localeCompare(a.added) || a.title.localeCompare(b.title));

export const getEntry = (slug: string) => getEntries().find((e) => e.slug === slug);

/** The component path named in an entry's "Linked component" section, e.g. "media/parallax-image". */
export const linkedComponentPath = (slug: string) => {
    const text = readFileSync(join(dir, `${slug}.md`), 'utf8');
    const body = text.split('\n## Linked component')[1]?.split('\n## ')[0] ?? '';
    return body.match(/`components\/([^`\s]+)`/)?.[1] ?? '';
};

/** Slugs listed in library/build-queue.md (the rebuild plan). */
export const getQueuedSlugs = (): Set<string> => {
    try {
        const text = readFileSync(join(process.cwd(), 'library', 'build-queue.md'), 'utf8');
        return new Set([...text.matchAll(/library\/entries\/([^\s|]+)\.md/g)].map((m) => m[1]));
    } catch {
        return new Set();
    }
};
