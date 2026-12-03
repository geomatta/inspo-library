import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { getAll } from '@/lib/registry';
import { CategoryView } from '@/components/category-view';

async function Category({ params }: { params: Promise<{ category: string }> }) {
    const { category } = await params;
    const items = getAll().filter(({ meta }) => meta.category === category);
    if (items.length === 0) notFound();
    return (
        <>
            <h1 className="text-2xl font-semibold tracking-tight capitalize">{category}</h1>
            <CategoryView
                category={category}
                items={items.map(({ path, meta }) => ({ path, meta }))}
            />
        </>
    );
}

export default function Page(props: PageProps<'/c/[category]'>) {
    return (
        <Suspense fallback={<p className="text-muted">Loading…</p>}>
            <Category params={props.params} />
        </Suspense>
    );
}
