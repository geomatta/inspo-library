'use client';

import Link from 'next/link';
import { useId, useState } from 'react';
import { LoadMore, useLoadMore } from '@/components/load-more';
import { CopyButton } from '@/components/copy-button';
import { FilterDropdown, useOpenMenu } from '@/components/filter-dropdown';
import { LibraryView } from '@/components/library-view';
import { kindPath, type AiArticle, type AiItem } from '@/lib/ai-types';
import type { Taxonomy } from '@/lib/taxonomy';

type Tab = 'skill' | 'mcp' | 'article';

const TABS: { id: Tab; label: string }[] = [
    { id: 'skill', label: 'Skills' },
    { id: 'mcp', label: 'MCP servers' },
    { id: 'article', label: 'Articles' },
];

const hasInstall = (i: AiItem) => !/^not found/i.test(i.install);
const href = (i: AiItem) => `/ai/${kindPath(i.kind)}/${i.slug}`;
/** Skills from a plugin or built-in set group by provider; the rest group by source repo. */
const keyOf = (i: AiItem) => (!i.providedBy || i.providedBy === 'user' ? i.source : i.providedBy);
/** A readable name for a source: owner/repo for GitHub, else the page slug as words (or the host). */
const sourceLabel = (src: string) => {
    const gh = /^https?:\/\/(?:www\.)?github\.com\/(.+?)\/?$/.exec(src);
    if (gh) return gh[1];
    try {
        const u = new URL(src);
        const words = (u.pathname.split('/').filter(Boolean).pop() ?? '')
            .replace(/^\d+-/, '')
            .replace(/[-_]+/g, ' ')
            .replace(/\b(\w+) s\b/g, "$1's")
            .trim();
        return words ? words[0].toUpperCase() + words.slice(1) : u.hostname.replace(/^www\./, '');
    } catch {
        return src;
    }
};
const labelOf = (i: AiItem) =>
    i.providedBy && i.providedBy !== 'user' ? i.providedBy : sourceLabel(i.source);
const nounOf = (kind: AiItem['kind']) => {
    return kind === 'mcp' ? 'servers' : 'skills';
};

type Group = { key: string; label: string; items: AiItem[] };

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

function Tags({ tags }: { tags: string[] }) {
    return (
        <p className="flex flex-wrap gap-2 text-sm">
            {tags.map((t) => (
                <span key={t} className="rounded-pill border border-border px-3 py-1 text-muted">
                    {t}
                </span>
            ))}
        </p>
    );
}

/** A skill. When it is an umbrella, its nested skills open inside the card. */
function ItemCard({ item, nested }: { item: AiItem; nested: AiItem[] }) {
    const [open, setOpen] = useState(false);
    const panel = useId();
    return (
        <li
            data-card=""
            data-stack={nested.length > 0 && !open ? '' : undefined}
            className={`flex flex-col gap-3 rounded-card border border-border bg-surface-raised p-6 shadow-card ${open ? 'col-span-full' : ''}`}
        >
            <h3 className="text-lg font-semibold tracking-tight wrap-break-word">
                <Link href={href(item)} data-link="">
                    {item.name}
                </Link>
            </h3>
            <Tags tags={item.areaTags.slice(0, 3)} />
            <p className="line-clamp-4 text-sm text-muted">{item.useWhen}</p>
            {nested.length > 0 && (
                <>
                    <button
                        type="button"
                        aria-expanded={open}
                        aria-controls={panel}
                        onClick={() => setOpen(!open)}
                        data-more=""
                        className="mt-auto min-h-11 text-sm"
                    >
                        <span data-count="">{nested.length}</span>
                        {open ? 'Hide nested skills' : 'Show nested skills'}
                    </button>
                    <ul
                        id={panel}
                        hidden={!open}
                        className="grid gap-4 tablet:grid-cols-2 desktop:grid-cols-3"
                    >
                        {nested.map((c) => (
                            <ItemCard key={c.slug} item={c} nested={[]} />
                        ))}
                    </ul>
                </>
            )}
        </li>
    );
}

/** A set of skills from one plugin or repo. One box; click to open the skills inside. */
function CollectionCard({
    group,
    total,
    childrenOf,
    startOpen,
}: {
    group: Group;
    total: number;
    childrenOf: (i: AiItem) => AiItem[];
    startOpen: boolean;
}) {
    const [open, setOpen] = useState(startOpen);
    const panel = useId();
    const first = group.items[0];
    const count = group.items.reduce((n, i) => n + 1 + childrenOf(i).length, 0);
    const installs = new Set(group.items.map((i) => i.install));
    const install = installs.size === 1 && hasInstall(first) ? first.install : null;
    const tagCount = new Map<string, number>();
    for (const i of group.items)
        for (const t of i.areaTags) tagCount.set(t, (tagCount.get(t) ?? 0) + 1);
    const tags = [...tagCount]
        .sort((a, b) => b[1] - a[1])
        .slice(0, 4)
        .map(([t]) => t);
    const preview = group.items
        .slice(0, 3)
        .map((i) => i.name.split(':').pop())
        .join(', ');

    return (
        <li
            data-card=""
            data-stack={open ? undefined : ''}
            className={`flex flex-col gap-3 rounded-card border border-border bg-surface-raised p-6 shadow-card ${open ? 'col-span-full' : ''}`}
        >
            <button
                type="button"
                aria-expanded={open}
                aria-controls={panel}
                onClick={() => setOpen(!open)}
                data-collection=""
                className="flex min-h-11 w-full flex-col gap-3 text-left"
            >
                <span className="flex items-start justify-between gap-3">
                    <span className="min-w-0 text-lg font-semibold tracking-tight wrap-break-word">
                        {group.label}
                    </span>
                    <span data-count="" aria-label={`${count} ${nounOf(first.kind)}`} className="shrink-0">
                        {count === total ? count : `${count}/${total}`}
                    </span>
                </span>
                <span className="text-sm text-muted">
                    {preview}
                    {group.items.length > 3 ? ', …' : ''}
                </span>
            </button>
            <Tags tags={tags} />
            {install && (
                <div className="flex flex-wrap items-center gap-2">
                    <code data-cmd="">{install}</code>
                    <CopyButton text={install} label="Copy install" />
                </div>
            )}
            <p className="text-sm text-accent" aria-hidden="true" data-more-hint="">
                {open ? 'Click the title to close' : `Click to open ${count} ${nounOf(first.kind)}`}
            </p>
            <ul
                id={panel}
                hidden={!open}
                className="grid gap-4 tablet:grid-cols-2 desktop:grid-cols-3"
            >
                {group.items.map((i) => (
                    <ItemCard key={i.slug} item={i} nested={childrenOf(i)} />
                ))}
            </ul>
        </li>
    );
}

type Facet = 'area' | 'stack' | 'provider';
type Picked = Record<Facet, string[]>;

const providerOf = (i: AiItem) =>
    !i.providedBy || i.providedBy === 'user' ? 'user' : i.providedBy;
const providerLabel = (v: string) => (v === 'user' ? 'Installed on its own' : v);

const FACETS: { facet: Facet; label: string; get: (i: AiItem) => string[] }[] = [
    { facet: 'area', label: 'Area', get: (i) => i.areaTags },
    { facet: 'stack', label: 'Stack', get: (i) => i.stack },
    { facet: 'provider', label: 'Provided by', get: (i) => [providerOf(i)] },
];

const NONE: Picked = { area: [], stack: [], provider: [] };

export function AiView({
    items,
    articles,
    taxonomy,
}: {
    items: AiItem[];
    articles: AiArticle[];
    taxonomy: Taxonomy;
}) {
    const [tab, setTab] = useState<Tab>('skill');
    const [picked, setPicked] = useState<Picked>(NONE);
    const [query, setQuery] = useState('');
    const [open, setOpen] = useOpenMenu<Facet>();

    const q = query.trim().toLowerCase();
    const filtering = Boolean(q || Object.values(picked).some((v) => v.length > 0));
    const pool = items.filter((i) => i.kind === tab);

    const words = q.split(' ').filter(Boolean);
    const hit = (text: string) => {
        const hay = text.toLowerCase();
        return words.every((w) => hay.includes(w));
    };
    /** Within a facet any picked value matches; across facets all must match. */
    const matches = (i: AiItem, skip?: Facet) =>
        i.kind === tab &&
        FACETS.every(
            ({ facet, get }) =>
                facet === skip ||
                picked[facet].length === 0 ||
                picked[facet].some((v) => get(i).includes(v)),
        ) &&
        hit(
            [
                i.name,
                i.providedBy,
                i.author,
                i.source,
                i.useWhen,
                i.whatItIs,
                i.whatItDoes,
                i.install,
                ...i.areaTags,
                ...i.stack,
            ].join(' '),
        );
    const countOf = (facet: Facet, value: string, get: (i: AiItem) => string[]) =>
        items.filter((i) => matches(i, facet) && get(i).includes(value)).length;
    const optionsOf = (facet: Facet, get: (i: AiItem) => string[]) =>
        [...new Set(pool.flatMap(get))]
            .sort((a, b) => a.localeCompare(b))
            .filter((v) => picked[facet].includes(v) || countOf(facet, v, get) > 0)
            .map((value) => ({
                value,
                label: facet === 'provider' ? providerLabel(value) : value,
            }));
    const toggle = (facet: Facet, value: string) =>
        setPicked((p) => ({
            ...p,
            [facet]: p[facet].includes(value)
                ? p[facet].filter((x) => x !== value)
                : [...p[facet], value],
        }));

    const matched = items.filter((i) => matches(i));
    const matchedNames = new Set(matched.map((i) => i.name));
    // A matching child keeps its umbrella visible, so a filter shows parent and nested skill together.
    const visible = [
        ...matched,
        ...items.filter(
            (i) =>
                !matchedNames.has(i.name) &&
                i.kind === tab &&
                items.some((c) => c.partOf === i.name && matchedNames.has(c.name)),
        ),
    ];
    const visibleNames = new Set(visible.map((i) => i.name));
    const childrenOf = (i: AiItem) => visible.filter((c) => c.partOf === i.name);
    const top = visible.filter((i) => !i.partOf || !visibleNames.has(i.partOf));

    const map = new Map<string, Group>();
    for (const i of top) {
        const key = keyOf(i);
        const g = map.get(key) ?? { key, label: labelOf(i), items: [] };
        g.items.push(i);
        map.set(key, g);
    }
    const all = [...map.values()];
    const collections = all
        .filter((g) => g.items.length > 1)
        .sort((a, b) => b.items.length - a.items.length);
    const singles = all.filter((g) => g.items.length === 1).map((g) => g.items[0]);
    const cards = [
        ...collections.map((g) => ({ g, i: null as AiItem | null })),
        ...singles.map((i) => ({ g: null as Group | null, i })),
    ];
    const { visible: shownCards, total: cardTotal, more } = useLoadMore(cards, tab + query + JSON.stringify(picked));
    const totalOf = (g: Group) => items.filter((i) => i.kind === tab && keyOf(i) === g.key).length;

    return (
        <>
            <div role="group" aria-label="Kind" className="mt-6 flex flex-wrap gap-2">
                {TABS.map((t) => (
                    <Chip
                        key={t.id}
                        label={t.label}
                        active={tab === t.id}
                        onClick={() => {
                            setTab(t.id);
                            setPicked(NONE);
                            setOpen(null);
                        }}
                    />
                ))}
            </div>

            {tab === 'article' ? (
                <LibraryView entries={articles} taxonomy={taxonomy} />
            ) : (
                <>
                    <div className="relative mt-4 flex flex-wrap items-center gap-3">
                        <label className="block w-full tablet:w-auto tablet:min-w-72">
                            <span className="sr-only">Search</span>
                            <input
                                type="search"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Search by name, purpose or stack"
                                className="min-h-11 w-full rounded-control border border-border-strong bg-surface px-4 text-sm"
                            />
                        </label>
                        {FACETS.map(({ facet, label, get }) => (
                            <FilterDropdown
                                key={facet}
                                label={label}
                                options={optionsOf(facet, get)}
                                picked={picked[facet]}
                                countOf={(v) => countOf(facet, v, get)}
                                open={open === facet}
                                onOpen={(o) => setOpen(o ? facet : null)}
                                onToggle={(v) => toggle(facet, v)}
                                onClear={() => setPicked((p) => ({ ...p, [facet]: [] }))}
                            />
                        ))}
                    </div>

                    <p
                        className="mt-4 flex flex-wrap items-center gap-3 text-sm text-muted"
                        aria-live="polite"
                    >
                        {matched.length} shown
                        {filtering && (
                            <button
                                type="button"
                                onClick={() => {
                                    setPicked(NONE);
                                    setQuery('');
                                }}
                                data-link=""
                                className="min-h-11 px-2"
                            >
                                Clear filters
                            </button>
                        )}
                    </p>

                    <ul className="mt-4 grid gap-6 tablet:grid-cols-2 desktop:grid-cols-3">
                        {shownCards.map(({ g, i }) =>
                            g ? (
                                <CollectionCard
                                    key={`${g.key}-${filtering}`}
                                    group={g}
                                    total={totalOf(g)}
                                    childrenOf={childrenOf}
                                    startOpen={filtering}
                                />
                            ) : (
                                <ItemCard key={`${i!.slug}-${filtering}`} item={i!} nested={childrenOf(i!)} />
                            ),
                        )}
                    </ul>
                    <LoadMore shown={shownCards.length} total={cardTotal} onMore={more} noun="cards" />

                    {matched.length === 0 && (
                        <p className="mt-8 rounded-card border border-dashed border-border p-8 text-center text-muted">
                            Nothing here yet.
                        </p>
                    )}
                </>
            )}
        </>
    );
}
