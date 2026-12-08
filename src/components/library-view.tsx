'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FilterDropdown, useOpenMenu } from '@/components/filter-dropdown';
import type { Entry } from '@/lib/entries';

/** The fields a library card uses (the AI view passes a slimmer article). */
type CardEntry = Omit<Entry, 'license' | 'sections'>;
import type { Taxonomy, TaxonomyValue } from '@/lib/taxonomy';

type Dim = 'kind' | 'field' | 'purpose' | 'topic';
type Picked = Record<Dim, string[]>;

const DIMS: { dim: Dim; label: string; get: (e: CardEntry) => string[] }[] = [
    { dim: 'kind', label: 'Format', get: (e) => e.kinds },
    { dim: 'field', label: 'Area', get: (e) => e.fields },
    { dim: 'topic', label: 'Subject', get: (e) => e.topics },
];

/** Usable and buildable entries give something to take, so their badge is filled. */
const TAKEABLE = new Set(['usable', 'buildable']);

export function LibraryView({ entries, taxonomy }: { entries: CardEntry[]; taxonomy: Taxonomy }) {
    const [picked, setPicked] = useState<Picked>({ kind: [], field: [], purpose: [], topic: [] });
    const [open, setOpen] = useOpenMenu<Dim>();
    const [query, setQuery] = useState('');

    const valuesOf = (e: CardEntry, dim: Dim) =>
        dim === 'purpose' ? e.purposes : DIMS.find((d) => d.dim === dim)!.get(e);
    /** Within a dimension any picked value matches; across dimensions all must match. */
    const words = query.toLowerCase().split(' ').filter(Boolean);
    const matchesQuery = (e: CardEntry) => {
        const hay = [
            e.title,
            e.summary,
            ...e.kinds,
            ...e.fields,
            ...e.purposes,
            ...e.topics,
            ...e.techTags,
        ]
            .join(' ')
            .toLowerCase();
        return words.every((w) => hay.includes(w));
    };
    const matches = (e: CardEntry, skip?: Dim) =>
        matchesQuery(e) &&
        (Object.keys(picked) as Dim[]).every(
            (dim) =>
                dim === skip ||
                picked[dim].length === 0 ||
                picked[dim].some((v) => valuesOf(e, dim).includes(v)),
        );
    /** How many entries a value would show, given the other dimensions' picks. */
    const countOf = (dim: Dim, value: string) =>
        entries.filter((e) => matches(e, dim) && valuesOf(e, dim).includes(value)).length;
    const visibleValues = (dim: Dim): TaxonomyValue[] =>
        taxonomy[dim].filter((v) => picked[dim].includes(v.value) || countOf(dim, v.value) > 0);

    const toggle = (dim: Dim, value: string) =>
        setPicked((p) => ({
            ...p,
            [dim]: p[dim].includes(value) ? p[dim].filter((x) => x !== value) : [...p[dim], value],
        }));
    const pickPurpose = (value: string) =>
        setPicked((p) => ({ ...p, purpose: p.purpose[0] === value ? [] : [value] }));
    const clear = () => {
        setPicked({ kind: [], field: [], purpose: [], topic: [] });
        setQuery('');
    };

    const shown = entries.filter((e) => matches(e));
    const filtering = words.length > 0 || Object.values(picked).some((v) => v.length > 0);
    const labelOf = (dim: Dim, value: string) =>
        taxonomy[dim].find((v) => v.value === value)?.label ?? value;

    return (
        <>
            <div role="group" aria-labelledby="purpose-label" className="mt-6">
                <h2 id="purpose-label" className="text-lg font-semibold tracking-tight">
                    What do you want to do?
                </h2>
                <div className="mt-3 grid grid-cols-2 gap-3 tablet:grid-cols-4">
                    {visibleValues('purpose').map((v) => {
                        const active = picked.purpose.includes(v.value);
                        return (
                            <button
                                key={v.value}
                                type="button"
                                aria-pressed={active}
                                onClick={() => pickPurpose(v.value)}
                                data-pill=""
                                className="flex min-h-11 flex-col items-start gap-1 rounded-card px-4 py-3 text-left"
                            >
                                <span className="flex items-baseline gap-2 text-base">
                                    <span className="font-semibold">{v.label}</span>
                                    <span className="opacity-70">
                                        {countOf('purpose', v.value)}
                                    </span>
                                </span>
                                <span className="text-sm opacity-80">{v.meaning}</span>
                            </button>
                        );
                    })}
                </div>
            </div>

            <div className="relative mt-6 flex flex-wrap items-center gap-3">
                <label className="block w-full tablet:w-auto tablet:min-w-72">
                    <span className="sr-only">Search the library</span>
                    <input
                        type="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search anything: title, topic, tech…"
                        className="min-h-11 w-full rounded-control border border-border bg-surface px-4 text-sm"
                    />
                </label>
                {DIMS.map(({ dim, label }) => (
                    <FilterDropdown
                        key={dim}
                        label={label}
                        options={visibleValues(dim)}
                        picked={picked[dim]}
                        countOf={(v) => countOf(dim, v)}
                        open={open === dim}
                        onOpen={(o) => setOpen(o ? dim : null)}
                        onToggle={(v) => toggle(dim, v)}
                        onClear={() => setPicked((p) => ({ ...p, [dim]: [] }))}
                    />
                ))}
            </div>

            <p
                className="mt-4 flex flex-wrap items-center gap-3 text-sm text-muted"
                aria-live="polite"
            >
                {shown.length} of {entries.length} entries
                {filtering && (
                    <button type="button" onClick={clear} data-link="" className="min-h-11 px-2">
                        Clear filters
                    </button>
                )}
            </p>

            <ul className="mt-4 grid gap-4 tablet:grid-cols-2 desktop:grid-cols-3">
                {shown.map((e) => (
                    <li
                        key={e.slug}
                        id={e.slug}
                        data-entry=""
                        data-card=""
                        data-glass=""
                        className="relative flex flex-col gap-3 rounded-card border border-border bg-surface-raised p-6 shadow-card"
                    >
                        <h2 className="text-lg font-medium tracking-tight">
                            {/* The link stretches over the whole card; "Open source" sits above it. */}
                            <Link
                                href={`/library/${e.slug}`}
                                className="flex items-center justify-between gap-3 no-underline after:absolute after:inset-0 after:rounded-card"
                            >
                                {e.title}
                                <svg data-card-arrow="" aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M4 10h12M11 5l5 5-5 5" />
                                </svg>
                            </Link>
                        </h2>
                        <p className="flex flex-wrap gap-2 text-sm">
                            {e.purposes.map((p) => (
                                <span
                                    key={p}
                                    data-type-badge={TAKEABLE.has(p) ? '' : undefined}
                                    className={`rounded-pill px-3 py-1 ${TAKEABLE.has(p) ? '' : 'border border-border'}`}
                                >
                                    {labelOf('purpose', p)}
                                </span>
                            ))}
                            {[...e.kinds, ...e.fields, ...e.topics].map((t) => (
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
                                className="relative z-10 inline-flex min-h-11 items-center"
                            >
                                Open source<span className="sr-only"> (opens in a new tab)</span>
                            </a>
                        </p>
                    </li>
                ))}
            </ul>
        </>
    );
}
