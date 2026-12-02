'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { ComponentMeta } from '@/lib/meta';
import { cn } from '@/styles/utils';

type Item = { path: string; meta: ComponentMeta };

export function CategoryView({ category, items }: { category: string; items: Item[] }) {
    const [active, setActive] = useState<string | null>(null);
    const subs = [
        ...new Set(items.map(({ meta }) => meta.subCategory).filter(Boolean)),
    ] as string[];
    const shown = active ? items.filter(({ meta }) => meta.subCategory === active) : items;
    return (
        <>
            {subs.length > 0 && (
                <div
                    className="mt-4 flex flex-wrap gap-2"
                    role="group"
                    aria-label="Sub-category filter"
                >
                    {[null, ...subs].map((s) => (
                        <button
                            key={s ?? 'all'}
                            type="button"
                            aria-pressed={active === s}
                            onClick={() => setActive(s)}
                            className={cn(
                                'min-h-11 rounded-pill border border-border px-4 text-sm',
                                active === s && 'bg-accent text-accent-foreground',
                            )}
                        >
                            {s ?? 'All'}
                        </button>
                    ))}
                </div>
            )}
            <ul className="mt-6 grid gap-4 tablet:grid-cols-3">
                {shown.map(({ path, meta }) => (
                    <li key={path}>
                        <Link
                            href={`/c/${category}/${path.split('/').pop()}`}
                            className="block min-h-11 rounded-card border border-border bg-surface-raised p-6 shadow-card"
                        >
                            {meta.title}
                        </Link>
                    </li>
                ))}
            </ul>
        </>
    );
}
