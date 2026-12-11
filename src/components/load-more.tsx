'use client';

import { useState } from 'react';

/** Items shown at first, and added by each press of "Load more". */
export const PAGE = 12;

/**
 * Pages a long list. The limit belongs to one set of filters (`sig`): when the filters or the
 * search change, the list starts again at the first page. `reveal` widens the limit to include
 * an item (used for old `#slug` links that point past the first page).
 */
export function useLoadMore<T>(items: T[], sig: string, size = PAGE) {
    const [page, setPage] = useState({ sig, limit: size });
    const limit = page.sig === sig ? page.limit : size;
    return {
        visible: items.slice(0, limit),
        total: items.length,
        more: () => setPage({ sig, limit: limit + size }),
        reveal: (index: number) => setPage({ sig, limit: Math.max(limit, index + 1) }),
        done: items.length <= limit,
    };
}

/** "Showing 12 of 30" and the button; renders nothing once everything is shown. */
export function LoadMore({ shown, total, onMore, noun = '' }: { shown: number; total: number; onMore: () => void; noun?: string }) {
    if (shown >= total) return null;
    return (
        <div className="mt-8 flex flex-col items-center gap-3">
            <p className="text-sm text-muted" aria-live="polite">
                Showing {shown} of {total}
                {noun ? ` ${noun}` : ''}
            </p>
            <button
                type="button"
                onClick={onMore}
                data-pill=""
                className="inline-flex min-h-11 items-center rounded-control px-6 text-base"
            >
                Load more
            </button>
        </div>
    );
}
