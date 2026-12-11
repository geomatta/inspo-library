'use client';

import { useEffect, useMemo, useState, useSyncExternalStore, type CSSProperties, type ReactElement } from 'react';
import { slot } from 'torph/plugins/slot';
import { TextMorph } from 'torph/react';
import { cn } from '@/styles/utils';
import './torph-slot-auth.css';

/**
 * Sign-in code: a row of cells that each turn to a new digit, one after another.
 * The library `torph` (slot plugin) owns the morph. This wrapper owns layout, style,
 * the per-cell stagger, the code cycle and the draining timeout ring.
 */

const DIGIT = [slot()];
const RING = 94.25; // circumference of the r=15 ring in a 36 box

const subscribeMotion = (notify: () => void): (() => void) => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    query.addEventListener('change', notify);
    return () => query.removeEventListener('change', notify);
};
const usePrefersReducedMotion = (): boolean =>
    useSyncExternalStore(
        subscribeMotion,
        () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        () => false,
    );

type CellProps = { digit: string; delay: number; duration: number; gap: boolean };

/** One cell, handed its new digit `delay` ms after the code changes. */
function Cell({ digit, delay, duration, gap }: CellProps): ReactElement {
    const [shown, setShown] = useState(digit);
    useEffect(() => {
        const timer = setTimeout(() => setShown(digit), delay);
        return () => clearTimeout(timer);
    }, [digit, delay]);
    return (
        <span data-part="cell" data-gap={gap || undefined}>
            <TextMorph plugins={DIGIT} duration={duration}>
                {shown}
            </TextMorph>
        </span>
    );
}

export type SlotAuthProps = {
    /** Heading text above the cells. */
    title: string;
    /** Codes to cycle through. All codes should have the same length. */
    codes: readonly string[];
    /** Accessible name for the timeout ring. */
    timeoutLabel: string;
    /** Time one code stays, in ms. Default 3500. */
    codeDuration?: number;
    /** Delay between one cell turning and the next, in ms. Default 70. */
    stagger?: number;
    /** Morph duration per cell, in ms. Default 900. */
    morphDuration?: number;
    /** Insert a wider gap after this many digits (reads in groups). Default 3. 0 for none. */
    groupAfter?: number;
    /** Set false to stop the cycle. Default true. */
    autoPlay?: boolean;
    className?: string;
};

export function SlotAuth({
    title,
    codes,
    timeoutLabel,
    codeDuration = 3500,
    stagger = 70,
    morphDuration = 900,
    groupAfter = 3,
    autoPlay = true,
    className,
}: SlotAuthProps): ReactElement {
    const reduced = usePrefersReducedMotion();
    const [round, setRound] = useState(0);
    const [through, setThrough] = useState(0);
    const running = autoPlay && !reduced && codes.length > 1;

    useEffect(() => {
        if (!running) return;
        const started = performance.now();
        // The ring eases between ticks with a 160 ms CSS transition, so a tick every 160 ms is enough.
        const tick = (): void => {
            const elapsed = performance.now() - started;
            setRound(Math.floor(elapsed / codeDuration));
            setThrough((elapsed % codeDuration) / codeDuration);
        };
        const id = window.setInterval(tick, 160);
        return () => window.clearInterval(id);
    }, [running, codeDuration]);

    const code = codes[round % codes.length] ?? '';
    const digits = useMemo(() => [...code], [code]);

    return (
        <div data-torph="slot-auth" data-part="frame" className={cn('w-full', className)}>
            <article data-part="card" className="text-foreground">
                <div data-part="head">
                    <h2>{title}</h2>
                    <svg
                        role="img"
                        aria-label={timeoutLabel}
                        viewBox="0 0 36 36"
                        data-part="ring"
                    >
                        <circle cx="18" cy="18" r="15" />
                        <circle
                            cx="18"
                            cy="18"
                            r="15"
                            style={{ strokeDashoffset: RING * through } as CSSProperties}
                        />
                    </svg>
                </div>
                <div data-part="cells">
                    {digits.map((digit, i) => (
                        <Cell
                            key={i}
                            digit={digit}
                            delay={i * stagger}
                            duration={morphDuration}
                            gap={groupAfter > 0 && i === groupAfter}
                        />
                    ))}
                </div>
            </article>
        </div>
    );
}
