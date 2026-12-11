'use client';

import { useEffect, useState, useSyncExternalStore, type ReactElement } from 'react';
import { TextMorph } from 'torph/react';
import { cn } from '@/styles/utils';

/**
 * Greetings: a pill that cycles through words in different scripts.
 * The library `torph` owns the morph (it reads the text direction of each word).
 * This wrapper owns the pill, the cycle timer and the reduced motion fallback.
 * Content comes in through props.
 */

const REDUCED = '(prefers-reduced-motion: reduce)';

function usePrefersReducedMotion(): boolean {
    return useSyncExternalStore(
        (notify) => {
            const query = window.matchMedia(REDUCED);
            query.addEventListener('change', notify);
            return () => query.removeEventListener('change', notify);
        },
        () => window.matchMedia(REDUCED).matches,
        () => false,
    );
}

// Reduced motion holds at index 0, so the pill always shows a readable value.
function useCycle(length: number, interval: number): number {
    const [index, setIndex] = useState(0);
    const reducedMotion = usePrefersReducedMotion();

    useEffect(() => {
        if (reducedMotion || length < 2) return;
        const id = window.setInterval(() => setIndex((i) => (i + 1) % length), interval);
        return () => window.clearInterval(id);
    }, [length, interval, reducedMotion]);

    return index % Math.max(length, 1);
}

export type GreetingsProps = {
    /** Words to cycle through, in order. Left to right and right to left scripts both work. */
    items: readonly string[];
    /** Time each word stays, in ms. Default 1800. */
    interval?: number;
    className?: string;
};

export function Greetings({ items, interval = 1800, className }: GreetingsProps): ReactElement {
    const index = useCycle(items.length, interval);

    return (
        <div
            className={cn(
                'inline-flex items-center gap-2 rounded-pill bg-surface-sunken px-[var(--greetings-pad-x,1.125rem)] py-[var(--greetings-pad-y,0.625rem)] text-[length:var(--greetings-size,1rem)] font-medium leading-[1.25] text-foreground',
                className,
            )}
        >
            <TextMorph>{items[index] ?? ''}</TextMorph>
        </div>
    );
}
