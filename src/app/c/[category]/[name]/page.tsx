import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { getAll } from '@/lib/registry';

async function Detail({ params }: { params: Promise<{ category: string; name: string }> }) {
    const { category, name } = await params;
    const item = getAll().find(
        ({ path, meta }) => meta.category === category && path.split('/').pop() === name,
    );
    if (!item) notFound();
    const { meta, Demo } = item;
    return (
        <>
            <h1 className="text-2xl font-semibold tracking-tight">{meta.title}</h1>
            <p className="mt-2 text-muted">
                <a href={meta.sourceUrl} className="underline">
                    Source
                </a>
            </p>
            <div className="mt-6 rounded-card border border-border p-6">
                <Demo />
            </div>
        </>
    );
}

export default function Page(props: PageProps<'/c/[category]/[name]'>) {
    return (
        <Suspense fallback={<p className="text-muted">Loading…</p>}>
            <Detail params={props.params} />
        </Suspense>
    );
}
