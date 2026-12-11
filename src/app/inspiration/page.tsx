import type { Metadata } from 'next';
import { CollectionView } from '@/components/collection-view';
import { getEntries } from '@/lib/entries';
import { getTaxonomy } from '@/lib/taxonomy';

export const metadata: Metadata = {
    title: 'Inspiration · Inspo',
    description: 'Websites worth studying: company, agency, portfolio and product sites, by industry and style.',
};

export default function InspirationPage() {
    const entries = getEntries().filter((e) => e.kinds.includes('inspiration'));
    const t = getTaxonomy();
    return (
        <>
            <h1 data-gradient-text="" className="w-fit text-2xl font-semibold tracking-tight">
                Inspiration
            </h1>
            <p className="mt-2 text-muted">Websites to look at and learn from. Nothing to install, only ideas to take.</p>
            {entries.length === 0 ? (
                <p className="mt-8 rounded-card border border-dashed border-border p-8 text-center text-muted">
                    No inspiration yet.
                </p>
            ) : (
                <CollectionView
                    entries={entries}
                    noun="sites"
                    shots
                    groups={[
                        { label: 'Industry', values: t.industry },
                        { label: 'Style', values: t.style },
                    ]}
                />
            )}
        </>
    );
}
