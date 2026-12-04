'use client';

import { useState } from 'react';
import type { Entry } from '@/lib/entries';

const REPO = 'https://github.com/geomatta/inspo-library/blob/develop/library/entries';

function Chip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
    return (
        <button
            type="button"
            aria-pressed={active}
            onClick={onClick}
            data-pill=""
            className="min-h-11 rounded-pill px-4 text-sm"
        >
            {label}
        </button>
    );
}

export function LibraryView({ entries }: { entries: Entry[] }) {
    const [type, setType] = useState<string | null>(null);
    const [tag, setTag] = useState<string | null>(null);

    const types = [...new Set(entries.flatMap((e) => e.types))].sort((a, b) => a.localeCompare(b));
    const tags = [...new Set(entries.flatMap((e) => e.areaTags))].sort((a, b) => a.localeCompare(b));
    const shown = entries.filter(
        (e) => (!type || e.types.includes(type)) && (!tag || e.areaTags.includes(tag)),
    );

    return (
        <>
            <div className="mt-6 flex flex-col gap-3">
                <div role="group" aria-label="Filter by type" className="flex flex-wrap gap-2">
                    <Chip label="All types" active={type === null} onClick={() => setType(null)} />
                    {types.map((t) => (
                        <Chip key={t} label={t} active={type === t} onClick={() => setType(t)} />
                    ))}
                </div>
                <div role="group" aria-label="Filter by area" className="flex flex-wrap gap-2">
                    <Chip label="All areas" active={tag === null} onClick={() => setTag(null)} />
                    {tags.map((t) => (
                        <Chip key={t} label={t} active={tag === t} onClick={() => setTag(t)} />
                    ))}
                </div>
            </div>
            <p className="mt-4 text-sm text-muted" aria-live="polite">
                {shown.length} of {entries.length} entries
            </p>
            <ul className="mt-4 grid gap-4 tablet:grid-cols-2 desktop:grid-cols-3">
                {shown.map((e) => (
                    <li
                        key={e.slug}
                        className="flex flex-col gap-3 rounded-card border border-border bg-surface-raised p-6 shadow-card"
                    >
                        <h2 className="text-lg font-semibold tracking-tight">{e.title}</h2>
                        <p className="flex flex-wrap gap-2 text-sm">
                            {e.types.map((t) => (
                                <span key={t} data-type-badge="" className="rounded-pill px-3 py-1">
                                    {t}
                                </span>
                            ))}
                            {e.areaTags.map((t) => (
                                <span
                                    key={t}
                                    className="rounded-pill border border-border px-3 py-1 text-muted"
                                >
                                    {t}
                                </span>
                            ))}
                        </p>
                        <p className="line-clamp-4 text-sm text-muted">{e.summary}</p>
                        <p className="mt-auto flex flex-wrap gap-4 text-sm">
                            <a
                                href={e.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                data-link=""
                                className="inline-flex min-h-11 items-center"
                            >
                                Open source<span className="sr-only"> (opens in a new tab)</span>
                            </a>
                            <a
                                href={`${REPO}/${e.slug}.md`}
                                target="_blank"
                                rel="noopener noreferrer"
                                data-link=""
                                className="inline-flex min-h-11 items-center"
                            >
                                Read entry<span className="sr-only"> (opens in a new tab)</span>
                            </a>
                        </p>
                    </li>
                ))}
            </ul>
        </>
    );
}
