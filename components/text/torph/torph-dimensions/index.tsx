'use client';

import { useEffect, useState, useSyncExternalStore, type ReactElement } from 'react';
import { TextMorph } from 'torph/react';
import { cn } from '@/styles/utils';

/**
 * Dimensions: a screen size that morphs, for example "320 x 240" to "1920 x 1080".
 * Torph owns the morph, here with a spring. This wrapper owns layout, style, tabular figures,
 * the timer and the pause control. Content comes in through props.
 */

// Copied from the source demo.
const SPRING = { stiffness: 150, damping: 19, mass: 1.2 };

const subscribe = (notify: () => void): (() => void) => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    query.addEventListener('change', notify);
    return () => query.removeEventListener('change', notify);
};

function usePrefersReducedMotion(): boolean {
    return useSyncExternalStore(
        subscribe,
        () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        () => false,
    );
}

// Reduced motion holds at index 0, so the sequence always starts on a readable value.
function useCycle(length: number, interval: number, paused: boolean): number {
    const [index, setIndex] = useState(0);
    const reducedMotion = usePrefersReducedMotion();

    useEffect(() => {
        if (reducedMotion || paused || length < 2) return;
        const id = window.setInterval(() => setIndex((i) => (i + 1) % length), interval);
        return () => window.clearInterval(id);
    }, [length, interval, reducedMotion, paused]);

    return index;
}

export type DimensionsProps = {
    /** Sizes to step through, for example "320 \u00D7 240". */
    values: string[];
    /** Time between values in ms. Default 1600. */
    interval?: number;
    /** Accessible names for the pause control. */
    pauseLabel: string;
    playLabel: string;
    className?: string;
};

export function Dimensions({
    values,
    interval = 1600,
    pauseLabel,
    playLabel,
    className,
}: DimensionsProps): ReactElement {
    const [paused, setPaused] = useState(false);
    const index = useCycle(values.length, interval, paused);

    return (
        <div
            className={cn(
                'flex min-w-0 flex-col items-center gap-3 rounded-panel border border-border bg-surface-raised p-5 text-foreground',
                className,
            )}
        >
            <div className="font-sans text-[length:var(--torph-dimensions-size,1.5rem)] font-semibold leading-[1.35] tabular-nums text-foreground">
                <TextMorph ease={SPRING}>{values[index]!}</TextMorph>
            </div>
            <button
                type="button"
                aria-pressed={paused}
                onClick={() => setPaused((value) => !value)}
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-control px-3 text-xs text-muted transition-colors hover:bg-surface-sunken hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
                {paused ? playLabel : pauseLabel}
            </button>
        </div>
    );
}
