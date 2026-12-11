'use client';

import { useEffect, useState, useSyncExternalStore, type ReactElement } from 'react';
import { TextMorph } from 'torph/react';
import { mask } from 'torph/plugins/mask';
import { cn } from '@/styles/utils';

/**
 * Versions: a monospace version number whose changing characters slide in from behind
 * a mask. The library `torph` owns the morph and its `mask` plugin. This wrapper owns
 * the type style, the cycle timer and the reduced motion fallback. Content comes in
 * through props.
 */

// One stable array, so the plugin is not rebuilt on every render.
const MASK = [mask()];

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

// Reduced motion holds at index 0, so the line always shows a readable value.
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

export type VersionsProps = {
    /** Version strings to cycle through, in order. */
    items: readonly string[];
    /** Time each value stays, in ms. Default 1400. */
    interval?: number;
    className?: string;
};

export function Versions({ items, interval = 1400, className }: VersionsProps): ReactElement {
    const index = useCycle(items.length, interval);

    return (
        <TextMorph
            plugins={MASK}
            className={cn(
                'font-mono text-[length:var(--versions-size,1.5rem)] font-regular leading-[1.35] text-foreground',
                className,
            )}
        >
            {items[index] ?? ''}
        </TextMorph>
    );
}
