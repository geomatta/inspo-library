import type { Metadata } from 'next';
import { getEntries } from '@/lib/entries';
import { getTaxonomy } from '@/lib/taxonomy';
import { LibraryView } from '@/components/library-view';

export const metadata: Metadata = {
    title: 'Library · Inspo',
    description:
        'Saved inspiration links: articles, demos, sites and techniques, tagged and summarised.',
};

export default function LibraryPage() {
    const entries = getEntries();
    return (
        <>
            <h1 data-gradient-text="" className="w-fit text-2xl font-semibold tracking-tight">
                Library
            </h1>
            <p className="mt-2 text-muted">
                Saved links, each with what it is and the technique behind it.
            </p>
            {entries.length === 0 ? (
                <p className="mt-8 rounded-card border border-dashed border-border p-8 text-center text-muted">
                    No entries yet.
                </p>
            ) : (
                <LibraryView entries={entries} taxonomy={getTaxonomy()} />
            )}
        </>
    );
}
