'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';

type SearchRecord = {
    type: 'Components' | 'Library' | 'AI';
    title: string;
    sub: string;
    href: string;
    external?: boolean;
    text: string;
};

const GROUPS: SearchRecord['type'][] = ['Components', 'Library', 'AI'];
const PER_GROUP = 6;

/** Edit distance with swaps (a typo like "animaton" or "motoin" costs 1). Stops early past `max`. */
const distance = (a: string, b: string, max: number) => {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    let prev2: number[] = [];
    let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
        const row = [i];
        let best = i;
        for (let j = 1; j <= b.length; j++) {
            const cost = a[i - 1] === b[j - 1] ? 0 : 1;
            let v = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + cost);
            if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
                v = Math.min(v, prev2[j - 2] + 1);
            }
            row.push(v);
            best = Math.min(best, v);
        }
        if (best > max) return max + 1;
        prev2 = prev;
        prev = row;
    }
    return prev[b.length];
};

/** A word close to `w` (typo or a longer word starting like it) among the tokens. */
const fuzzyHit = (w: string, tokens: string[]) => {
    if (w.length < 4) return false;
    const max = w.length >= 8 ? 2 : 1;
    return tokens.some(
        (t) => distance(w, t, max) <= max || (t.length > w.length && distance(w, t.slice(0, w.length), max) <= max),
    );
};

const tokenize = (s: string) => s.split(/[^a-z0-9]+/).filter((t) => t.length >= 3);

/**
 * Every word must match. Exact substring in the title scores 3, in the text 1.
 * Otherwise a typo-tolerant match scores 2 (title) or 0.5 (text). Words under 4 letters are exact only.
 */
const search = (index: SearchRecord[], query: string) => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (words.length === 0) return [];
    return index
        .map((r) => {
            const title = r.title.toLowerCase();
            let titleTokens: string[] | undefined;
            let textTokens: string[] | undefined;
            let score = 0;
            for (const w of words) {
                if (title.includes(w)) score += 3;
                else if (r.text.includes(w)) score += 1;
                else {
                    titleTokens ??= tokenize(title);
                    if (fuzzyHit(w, titleTokens)) {
                        score += 2;
                        continue;
                    }
                    textTokens ??= tokenize(r.text);
                    if (fuzzyHit(w, textTokens)) score += 0.5;
                    else return null;
                }
            }
            return { r, score };
        })
        .filter((x): x is { r: SearchRecord; score: number } => x !== null)
        .sort((a, b) => b.score - a.score)
        .map((x) => x.r);
};

export function SearchDialog() {
    const router = useRouter();
    const id = useId();
    const dialog = useRef<HTMLDialogElement>(null);
    const input = useRef<HTMLInputElement>(null);
    const [index, setIndex] = useState<SearchRecord[] | null>(null);
    const [failed, setFailed] = useState(false);
    const [query, setQuery] = useState('');
    const [active, setActive] = useState(0);

    const open = () => {
        if (!dialog.current?.open) dialog.current?.showModal();
        input.current?.focus();
        if (index === null && !failed) {
            fetch('/search-index.json')
                .then((r) => (r.ok ? (r.json() as Promise<SearchRecord[]>) : Promise.reject(new Error('search index'))))
                .then(setIndex)
                .catch(() => setFailed(true));
        }
    };

    // Ctrl/Cmd+K opens the search from anywhere.
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                open();
            }
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [index, failed]);

    const results = useMemo(() => (index ? search(index, query) : []), [index, query]);
    const groups = GROUPS.map((type) => ({
        type,
        items: results.filter((r) => r.type === type),
    })).filter((g) => g.items.length > 0);
    const shown = groups.flatMap((g) => g.items.slice(0, PER_GROUP));
    const optionId = (i: number) => `${id}-opt-${i}`;

    const close = () => dialog.current?.close();
    const go = (r: SearchRecord) => {
        close();
        if (r.external) window.open(r.href, '_blank', 'noopener,noreferrer');
        else router.push(r.href);
    };

    const onKeyDown = (e: React.KeyboardEvent) => {
        if (shown.length === 0) return;
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setActive((a) => (a + 1) % shown.length);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setActive((a) => (a - 1 + shown.length) % shown.length);
        } else if (e.key === 'Enter') {
            e.preventDefault();
            go(shown[Math.min(active, shown.length - 1)]);
        }
    };

    // Index of the first option of each group in the flat list (for the active option).
    const starts = groups.map((_, gi) =>
        groups.slice(0, gi).reduce((sum, g) => sum + Math.min(g.items.length, PER_GROUP), 0),
    );
    return (
        <>
            <button
                type="button"
                onClick={open}
                data-pill=""
                aria-haspopup="dialog"
                className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-control text-sm tablet:px-4"
            >
                <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" fill="none">
                    <circle cx="8.5" cy="8.5" r="5.5" stroke="currentColor" strokeWidth="1.8" />
                    <path d="m13 13 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
                <span className="sr-only tablet:not-sr-only">Search</span>
                <kbd className="hidden text-sm text-muted tablet:inline">Ctrl K</kbd>
            </button>

            <dialog
                ref={dialog}
                data-search-dialog=""
                data-glass="strong"
                aria-label="Search the site"
                onClick={(e) => {
                    if (e.target === dialog.current) close();
                }}
                onClose={() => {
                    setQuery('');
                    setActive(0);
                }}
                className="rounded-card border border-border bg-surface text-foreground"
            >
                <div className="flex items-center gap-2 border-b border-border p-3">
                    <input
                        ref={input}
                        type="search"
                        role="combobox"
                        aria-expanded={shown.length > 0}
                        aria-controls={`${id}-list`}
                        aria-activedescendant={shown.length > 0 ? optionId(Math.min(active, shown.length - 1)) : undefined}
                        aria-autocomplete="list"
                        aria-label="Search components, library and AI"
                        placeholder="Search components, library and AI…"
                        value={query}
                        onChange={(e) => {
                            setQuery(e.target.value);
                            setActive(0);
                        }}
                        onKeyDown={onKeyDown}
                        autoComplete="off"
                        className="min-h-11 min-w-0 flex-1 rounded-control border border-border bg-surface px-4 text-base"
                    />
                    <button
                        type="button"
                        onClick={close}
                        data-pill=""
                        className="inline-flex min-h-11 items-center rounded-control px-4 text-sm"
                    >
                        Close
                    </button>
                </div>

                <div id={`${id}-list`} role="listbox" aria-label="Results" data-search-list="" className="p-2">
                    {groups.map((g, gi) => (
                        <div key={g.type} role="group" aria-label={g.type}>
                            <p aria-hidden="true" data-search-group="" className="px-3 py-2 text-base">
                                <span data-gradient-text="">{g.type}</span>
                            </p>
                            {g.items.slice(0, PER_GROUP).map((r, ri) => {
                                const i = starts[gi] + ri;
                                return (
                                    <a
                                        key={`${r.type}-${r.href}`}
                                        id={optionId(i)}
                                        role="option"
                                        aria-selected={i === active}
                                        href={r.href}
                                        {...(r.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                        data-search-option=""
                                        onClick={(e) => {
                                            e.preventDefault();
                                            go(r);
                                        }}
                                        onMouseMove={() => setActive(i)}
                                        className="block min-h-11 rounded-control px-3 py-2"
                                    >
                                        <span className="block text-base font-medium">{r.title}</span>
                                        {r.sub ? <span className="block text-sm text-muted">{r.sub}</span> : null}
                                    </a>
                                );
                            })}
                        </div>
                    ))}
                </div>

                <p role="status" className="px-5 pb-4 text-sm text-muted">
                    {failed
                        ? 'Search could not load. Reload the page.'
                        : query.trim() === ''
                          ? 'Type to search. Use the arrow keys and Enter.'
                          : index === null
                            ? 'Loading…'
                            : shown.length === 0
                              ? 'No results.'
                              : `${results.length} result${results.length === 1 ? '' : 's'}`}
                </p>
            </dialog>
        </>
    );
}
