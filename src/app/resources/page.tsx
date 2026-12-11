import type { Metadata } from 'next';
import { CollectionView } from '@/components/collection-view';
import { getEntries } from '@/lib/entries';
import { getTaxonomy } from '@/lib/taxonomy';

export const metadata: Metadata = {
    title: 'Resources · Inspo',
    description: 'Things to download and use on a website: fonts, photos, icons, illustrations and more.',
};

export default function ResourcesPage() {
    const entries = getEntries().filter((e) => e.kinds.includes('resource'));
    return (
        <>
            <h1 data-gradient-text="" className="w-fit text-2xl font-semibold tracking-tight">
                Resources
            </h1>
            <p className="mt-2 text-muted">Fonts, high-resolution images, icon sets and other things to download and use.</p>
            {entries.length === 0 ? (
                <p className="mt-8 rounded-card border border-dashed border-border p-8 text-center text-muted">
                    No resources yet.
                </p>
            ) : (
                <CollectionView
                    entries={entries}
                    noun="resources"
                    groups={[{ label: 'What you get', values: getTaxonomy().resource }]}
                />
            )}
        </>
    );
}
