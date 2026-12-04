'use client';

import Link from 'next/link';
import { useId, useState } from 'react';
import { CopyButton } from '@/components/copy-button';
import { kindPath, type AiArticle, type AiItem } from '@/lib/ai-types';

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
const labelOf = (i: AiItem) =>
    i.providedBy && i.providedBy !== 'user'
        ? i.providedBy
        : i.source.replace(/^https?:\/\/(www\.)?github\.com\//, '');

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
            <h3 className="text-lg font-semibold tracking-tight break-words">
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
                    <span className="text-lg font-semibold tracking-tight break-words">
                        {group.label}
                    </span>
                    <span data-count="" aria-label={`${count} skills`}>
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
                {open ? 'Click the title to close' : `Click to open ${count} skills`}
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

export function AiView({ items, articles }: { items: AiItem[]; articles: AiArticle[] }) {
    const [tab, setTab] = useState<Tab>('skill');
    const [picked, setPicked] = useState<string[]>([]);
    const [query, setQuery] = useState('');

    const q = query.trim().toLowerCase();
    const filtering = Boolean(q || picked.length);
    const pool = tab === 'article' ? articles : items.filter((i) => i.kind === tab);
    const tags = [...new Set(pool.flatMap((p) => p.areaTags))].sort((a, b) => a.localeCompare(b));
    const inTag = (areaTags: string[]) =>
        picked.length === 0 || picked.some((t) => areaTags.includes(t));
    const toggle = (t: string) =>
        setPicked((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]));

    const words = q.split(' ').filter(Boolean);
    const hit = (text: string) => {
        const hay = text.toLowerCase();
        return words.every((w) => hay.includes(w));
    };
    const matches = (i: AiItem) =>
        i.kind === tab &&
        inTag(i.areaTags) &&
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
    const matched = tab === 'article' ? [] : items.filter(matches);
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
    const totalOf = (g: Group) => items.filter((i) => i.kind === tab && keyOf(i) === g.key).length;

    const shownArticles =
        tab === 'article'
            ? articles.filter(
                  (a) =>
                      inTag(a.areaTags) &&
                      hit(`${a.title} ${a.summary} ${a.areaTags.join(' ')} ${a.types.join(' ')}`),
              )
            : [];
    const count = tab === 'article' ? shownArticles.length : matched.length;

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
                            setPicked([]);
                        }}
                    />
                ))}
            </div>

            <label className="mt-4 block">
                <span className="sr-only">Search</span>
                <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search by name, purpose or stack"
                    className="min-h-11 w-full max-w-[28rem] rounded-control border border-border bg-surface px-4 text-sm"
                />
            </label>

            {tags.length > 0 && (
                <div role="group" aria-label="Filter by area" className="mt-3 flex flex-wrap gap-2">
                    <Chip
                        label="All areas"
                        active={picked.length === 0}
                        onClick={() => setPicked([])}
                    />
                    {tags.map((t) => (
                        <Chip
                            key={t}
                            label={t}
                            active={picked.includes(t)}
                            onClick={() => toggle(t)}
                        />
                    ))}
                </div>
            )}

            <p className="mt-4 text-sm text-muted" aria-live="polite">
                {count} shown
            </p>

            {tab !== 'article' && (
                <ul className="mt-4 grid gap-6 tablet:grid-cols-2 desktop:grid-cols-3">
                    {collections.map((g) => (
                        <CollectionCard
                            key={`${g.key}-${filtering}`}
                            group={g}
                            total={totalOf(g)}
                            childrenOf={childrenOf}
                            startOpen={filtering}
                        />
                    ))}
                    {singles.map((i) => (
                        <ItemCard key={`${i.slug}-${filtering}`} item={i} nested={childrenOf(i)} />
                    ))}
                </ul>
            )}

            {tab === 'article' && (
                <ul className="mt-4 grid gap-4 tablet:grid-cols-2 desktop:grid-cols-3">
                    {shownArticles.map((a) => (
                        <li
                            key={a.slug}
                            data-card=""
                            className="flex flex-col gap-3 rounded-card border border-border bg-surface-raised p-6 shadow-card"
                        >
                            <h2 className="text-lg font-semibold tracking-tight break-words">
                                {a.title}
                            </h2>
                            <p className="flex flex-wrap gap-2 text-sm">
                                {a.types.map((t) => (
                                    <span
                                        key={t}
                                        data-type-badge=""
                                        className="rounded-pill px-3 py-1"
                                    >
                                        {t}
                                    </span>
                                ))}
                                {a.areaTags.map((t) => (
                                    <span
                                        key={t}
                                        className="rounded-pill border border-border px-3 py-1 text-muted"
                                    >
                                        {t}
                                    </span>
                                ))}
                            </p>
                            <p className="line-clamp-4 text-sm text-muted">{a.summary}</p>
                            <a
                                href={a.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                data-link=""
                                className="mt-auto inline-flex min-h-11 items-center text-sm"
                            >
                                Open source<span className="sr-only"> (opens in a new tab)</span>
                            </a>
                        </li>
                    ))}
                </ul>
            )}

            {count === 0 && (
                <p className="mt-8 rounded-card border border-dashed border-border p-8 text-center text-muted">
                    Nothing here yet.
                </p>
            )}
        </>
    );
}
