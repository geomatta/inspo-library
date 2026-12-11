'use client';

import { useEffect, useState, type ReactElement } from 'react';
import { TextMorph } from 'torph/react';
import { cn } from '@/styles/utils';
import { usePrefersReducedMotion } from '../../_shared/use-prefers-reduced-motion';

/**
 * Results summary: one sentence ("Showing 24 of 1,208 results") whose numbers change.
 * The library `torph` owns the morph. This wrapper owns the cycle, the spring and the
 * type. Content comes in through props.
 */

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
