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
    summary: string;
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
                summary: summary.replaceAll('`', ''),
            };
        })
        .sort((a, b) => b.added.localeCompare(a.added) || a.title.localeCompare(b.title));
