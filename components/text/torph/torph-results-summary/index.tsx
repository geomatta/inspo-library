'use client';

import { useEffect, useState, useSyncExternalStore, type ReactElement } from 'react';
import { TextMorph } from 'torph/react';
import { cn } from '@/styles/utils';

/**
 * Results summary: one sentence ("Showing 24 of 1,208 results") whose numbers change.
 * The library `torph` owns the morph. This wrapper owns the cycle, the spring and the
 * type. Content comes in through props.
 */

const REDUCED_QUERY = '(prefers-reduced-motion: reduce)';

function subscribeReduced(onChange: () => void): () => void {
    const query = window.matchMedia(REDUCED_QUERY);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
}

function usePrefersReducedMotion(): boolean {
    return useSyncExternalStore(
        subscribeReduced,
        () => window.matchMedia(REDUCED_QUERY).matches,
        () => false,
    );
}

// The spring the source passes to TextMorph, copied exactly.
const SPRING = { stiffness: 150, damping: 19, mass: 1.2 };

export type ResultsSummaryItem = { shown: number; total: number };

export type ResultsSummaryProps = {
    /** The states the sentence steps through, in order. */
    items: readonly ResultsSummaryItem[];
    /** Builds the sentence for one state. Format numbers here, for example with toLocaleString. */
    format: (item: ResultsSummaryItem) => string;
    /** Milliseconds between states. Default 2000. */
    interval?: number;
    className?: string;
};

export function ResultsSummary({
    items,
    format,
    interval = 2000,
    className,
}: ResultsSummaryProps): ReactElement {
    const [index, setIndex] = useState(0);
    const reducedMotion = usePrefersReducedMotion();

    // Reduced motion holds on the first state, so the sentence stays readable.
    useEffect(() => {
        if (reducedMotion || items.length < 2) return;
        const id = window.setInterval(() => setIndex((i) => (i + 1) % items.length), interval);
        return () => window.clearInterval(id);
    }, [reducedMotion, items.length, interval]);

    const item = items[index % items.length]!;

    return (
        <div
            className={cn(
                'text-[length:var(--torph-results-summary-size,1.125rem)] font-semibold leading-[1.35] text-foreground',
                className,
            )}
        >
            <TextMorph ease={SPRING}>{format(item)}</TextMorph>
        </div>
    );
}
