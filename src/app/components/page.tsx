import Link from 'next/link';
import { getCategories } from '@/lib/registry';

export default function ComponentsPage() {
    const categories = getCategories();
    return (
        <>
            <h1 data-gradient-text="" className="w-fit text-2xl font-semibold tracking-tight">
                Components
            </h1>
            <p className="mt-2 text-muted">Reusable components, grouped by purpose.</p>
            {categories.length === 0 ? (
                <p className="mt-8 rounded-card border border-dashed border-border p-8 text-center text-muted">
                    No components yet. Send a link to start the library.
                </p>
            ) : (
                <ul className="mt-8 grid gap-4 tablet:grid-cols-3">
                    {categories.map(({ name, count }) => (
                        <li key={name}>
                            <Link
                                href={`/c/${name}`}
                                data-card=""
                                className="block min-h-11 rounded-card border border-border bg-surface-raised p-6 shadow-card"
                            >
                                <span className="text-lg font-medium capitalize">{name}</span>
                                <span className="block text-sm text-muted">
                                    {count} component(s)
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </>
    );
}
