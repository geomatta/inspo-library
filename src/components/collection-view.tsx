'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { LoadMore, useLoadMore } from '@/components/load-more';
import type { Entry } from '@/lib/entries';
import type { TaxonomyValue } from '@/lib/taxonomy';

export type Group = { label: string; values: TaxonomyValue[] };

type CardEntry = Omit<Entry, 'sections'>;

/** A filtered page of library entries (Resources, Inspiration): search, tag groups, cards, load more. */
export function CollectionView({
    entries,
    groups,
    noun,
    shots = false,
}: {
    entries: CardEntry[];
    groups: Group[];
    noun: string;
    /** Show the entry's screenshot on top of the card. */
    shots?: boolean;
}) {
    const [query, setQuery] = useState('');
    const [picked, setPicked] = useState<Record<string, string[]>>({});

    const words = query.toLowerCase().split(' ').filter(Boolean);
    const matches = (e: CardEntry, skip?: string) =>
        words.every((w) => [e.title, e.summary, ...e.topics, e.license].join(' ').toLowerCase().includes(w)) &&
        groups.every(
            (g) =>
                g.label === skip ||
                !(picked[g.label]?.length > 0) ||
                picked[g.label].some((v) => e.topics.includes(v)),
        );
    const countOf = (g: Group, v: string) => entries.filter((e) => matches(e, g.label) && e.topics.includes(v)).length;
    const toggle = (g: Group, v: string) =>
        setPicked((p) => {
            const now = p[g.label] ?? [];
            return { ...p, [g.label]: now.includes(v) ? now.filter((x) => x !== v) : [...now, v] };
        });

    const shown = entries.filter((e) => matches(e));
    const filtering = words.length > 0 || Object.values(picked).some((v) => v.length > 0);
    const { visible, total, more } = useLoadMore(shown, query + JSON.stringify(picked));

    return (
        <>
            <label className="mt-6 block w-full tablet:max-w-96">
                <span className="sr-only">Search {noun}</span>
                <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={`Search ${noun}…`}
                    className="min-h-11 w-full rounded-control border border-border-strong bg-surface px-4 text-sm"
                />
            </label>

            {groups.map((g) => (
                <div key={g.label} role="group" aria-label={g.label} className="mt-4">
                    <h2 className="text-sm font-semibold text-muted">{g.label}</h2>
                    <div className="mt-2 flex flex-wrap gap-2">
                        {g.values
                            .filter((v) => picked[g.label]?.includes(v.value) || countOf(g, v.value) > 0)
                            .map((v) => (
                                <button
                                    key={v.value}
                                    type="button"
                                    data-pill=""
                                    aria-pressed={picked[g.label]?.includes(v.value) ?? false}
                                    title={v.meaning}
                                    onClick={() => toggle(g, v.value)}
                                    className="inline-flex min-h-11 items-center gap-2 rounded-control px-4 text-sm"
                                >
                                    {v.label}
                                    <span className="opacity-70">{countOf(g, v.value)}</span>
                                </button>
                            ))}
                    </div>
                </div>
            ))}

            <p className="mt-4 flex flex-wrap items-center gap-3 text-sm text-muted" aria-live="polite">
                {shown.length} of {entries.length} {noun}
                {filtering && (
                    <button
                        type="button"
                        data-link=""
                        className="min-h-11 px-2"
                        onClick={() => {
                            setQuery('');
                            setPicked({});
                        }}
                    >
                        Clear filters
                    </button>
                )}
            </p>

            <ul className="mt-4 grid gap-4 tablet:grid-cols-2 desktop:grid-cols-3">
                {visible.map((e) => (
                    <li
                        key={e.slug}
                        data-card=""
                        data-glass=""
                        className="relative flex flex-col overflow-hidden rounded-card border border-border bg-surface-raised shadow-card"
                    >
                        {shots && e.image && (
                            <Image
                                src={e.image}
                                alt={`Screenshot of ${e.title}`}
                                width={1200}
                                height={750}
                                sizes="(min-width: 1440px) 33vw, (min-width: 1024px) 50vw, 100vw"
                                className="aspect-8/5 w-full border-b border-border object-cover object-top"
                            />
                        )}
                        <div className="flex flex-1 flex-col gap-3 p-6">
                            <h3 className="text-lg font-medium tracking-tight">
                                <Link
                                    href={`/library/${e.slug}`}
                                    className="no-underline after:absolute after:inset-0"
                                >
                                    {e.title}
                                </Link>
                            </h3>
                            <p className="flex flex-wrap gap-2 text-sm">
                                {e.topics.map((t) => (
                                    <span key={t} className="rounded-pill border border-border px-3 py-1 text-muted">
                                        {t}
                                    </span>
                                ))}
                                {e.license && e.license !== 'not stated' && (
                                    <span className="rounded-pill border border-border px-3 py-1 text-muted">
                                        Licence: {e.license}
                                    </span>
                                )}
                            </p>
                            <p className="line-clamp-3 text-sm text-muted">{e.summary}</p>
                            <p className="mt-auto text-sm">
                                <a
                                    href={e.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    data-link=""
                                    className="relative z-10 inline-flex min-h-11 items-center"
                                >
                                    {shots ? 'Visit site' : 'Get it'}
                                    <span className="sr-only"> (opens in a new tab)</span>
                                </a>
                            </p>
                        </div>
                    </li>
                ))}
            </ul>

            <LoadMore shown={visible.length} total={total} onMore={more} noun={noun} />
        </>
    );
}
