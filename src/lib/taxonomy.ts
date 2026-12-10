import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export type TaxonomyValue = { value: string; label: string; meaning: string };
export type Taxonomy = Record<'kind' | 'field' | 'purpose' | 'topic' | 'resource' | 'industry' | 'style', TaxonomyValue[]>;

const strip = (s: string) => s.replaceAll('`', '').trim();

/** Rows of the table under a `## <heading>` section of library/taxonomy.md. */
const rows = (text: string, heading: string): TaxonomyValue[] => {
    const body = text.split(new RegExp(`^## ${heading}\\s*$`, 'm'))[1]?.split(/^## /m)[0] ?? '';
    return body
        .split('\n')
        .filter((l) => l.startsWith('|') && !/^\|\s*(Value|-)/.test(l))
        .map((l) => l.split('|').slice(1, -1).map(strip))
        .map((cells) =>
            cells.length >= 3
                ? { value: cells[0], label: cells[1], meaning: cells[2] }
                : { value: cells[0], label: cells[0], meaning: cells[1] ?? '' },
        );
};

/** Reads library/taxonomy.md, the single source for tag meanings. */
export const getTaxonomy = (): Taxonomy => {
    const text = readFileSync(join(process.cwd(), 'library', 'taxonomy.md'), 'utf8');
    return {
        kind: rows(text, 'Kind'),
        field: rows(text, 'Field'),
        purpose: rows(text, 'Purpose'),
        topic: rows(text, 'Topic'),
        resource: rows(text, 'Resource kind'),
        industry: rows(text, 'Industry'),
        style: rows(text, 'Style'),
    };
};
