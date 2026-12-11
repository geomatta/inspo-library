'use client';

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type ReactElement } from 'react';
import { TextMorph } from 'torph/react';
import { cn } from '@/styles/utils';
import './torph-number.css';

/**
 * Number typing: a value that is typed, edited in the middle and deleted, with a caret.
 * The library `torph` owns the morph, including caret-aware digit matching (`cursorIndex`).
 * This wrapper owns the layout, the caret position and the script that plays the edits.
 */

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

export type NumberStep = {
    /** The text shown after this step. */
    value: string;
    /** Caret position, in characters from the start. */
    cursor: number;
    /** How long to wait before the next step, in ms. */
    delay: number;
};

export type NumberTypingProps = {
    /** Script of edits played in a loop. The first step is the resting state. */
    steps: readonly NumberStep[];
    /** Accessible name for the group. Optional. */
    label?: string;
    className?: string;
};

export function NumberTyping({ steps, label, className }: NumberTypingProps): ReactElement {
    const [index, setIndex] = useState(0);
    const reduced = usePrefersReducedMotion();

    useEffect(() => {
        if (reduced || steps.length < 2) return;
        const timeout = setTimeout(() => setIndex((prev) => (prev + 1) % steps.length), steps[index]!.delay);
        return () => clearTimeout(timeout);
    }, [index, reduced, steps]);

    const step = steps[index] ?? steps[0]!;
    const measureRef = useRef<HTMLSpanElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [cursorX, setCursorX] = useState<number | null>(null);

    // Measure the text before the caret in a hidden copy with the same font.
    useLayoutEffect(() => {
        if (measureRef.current && containerRef.current) {
            const measure = measureRef.current.getBoundingClientRect();
            const container = containerRef.current.getBoundingClientRect();
            setCursorX(measure.right - container.left);
        }
    }, [index]);

    return (
        <div
            data-torph="number"
            data-part="frame"
            role={label ? 'group' : undefined}
            aria-label={label}
            className={cn('w-full text-foreground', className)}
        >
            <div ref={containerRef} data-part="line">
                <TextMorph cursorIndex={step.cursor}>{step.value}</TextMorph>
                <span ref={measureRef} data-part="measure" aria-hidden="true">
                    {step.value.slice(0, step.cursor)}
                </span>
                <span
                    data-part="caret"
                    aria-hidden="true"
                    style={cursorX != null ? { left: `${cursorX}px` } : undefined}
                />
            </div>
        </div>
    );
}
