import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export type Entry = {
    slug: string;
    title: string;
    url: string;
    added: string;
    types: string[];
    areaTags: string[];
    techTags: string[];
    summary: string;
};

const dir = join(process.cwd(), 'library', 'entries');

const field = (text: string, name: string) =>
    text.match(new RegExp(`^- ${name}:\\s*(.+)$`, 'm'))?.[1].trim() ?? '';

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
                types: list(field(text, 'Types')),
                areaTags: list(field(text, 'Area tags')),
                techTags: list(field(text, 'Tech tags')),
                summary: summary.replaceAll('`', ''),
            };
        })
        .sort((a, b) => b.added.localeCompare(a.added) || a.title.localeCompare(b.title));
