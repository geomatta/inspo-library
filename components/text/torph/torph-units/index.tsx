'use client';

import { useEffect, useState, useSyncExternalStore, type ReactElement } from 'react';
import { TextMorph } from 'torph/react';
import { cn } from '@/styles/utils';

/**
 * Units: two Torph morphs side by side that step through the same four sizes,
 * one glued to its unit ("819K") and one spaced ("910 KB"). Torph owns the morph.
 * This wrapper owns layout, style, the timer and the pause control. Content comes in through props.
 */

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

export type UnitsProps = {
    /** Values with the unit glued to the number, for example "819K". */
    glued: string[];
    /** Values with a space before the unit, for example "910 KB". Same length as `glued`. */
    spaced: string[];
    /** Text between the two columns. Default an en dash. */
    separator?: string;
    /** Time between values in ms. Default 1600. */
    interval?: number;
    /** Accessible names for the pause control. */
    pauseLabel: string;
    playLabel: string;
    className?: string;
};

export function Units({
    glued,
    spaced,
    separator = '\u2013',
    interval = 1600,
    pauseLabel,
    playLabel,
    className,
}: UnitsProps): ReactElement {
    const [paused, setPaused] = useState(false);
    const index = useCycle(Math.min(glued.length, spaced.length), interval, paused);
    const valueClass =
        'font-sans text-[length:var(--torph-units-size,1.5rem)] font-semibold leading-[1.35] text-foreground';

    return (
        <div
            className={cn(
                'flex min-w-0 flex-col items-center gap-3 rounded-panel border border-border bg-surface-raised p-5 text-foreground',
                className,
            )}
        >
            <div className="grid w-full grid-cols-[1fr_auto_1fr] items-center justify-items-center gap-4 text-center">
                <TextMorph className={valueClass}>{glued[index]!}</TextMorph>
                <span aria-hidden="true" className="text-base text-muted">
                    {separator}
                </span>
                <TextMorph className={valueClass}>{spaced[index]!}</TextMorph>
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
