'use client';

import { useState, type ReactElement } from 'react';
import { TextMorph } from 'torph/react';
import { cn } from '@/styles/utils';
import { useCycle } from '../../_shared/use-cycle';

/**
 * Currency swap: one price whose currency symbol morphs while the amount stays put.
 * Torph owns the morph. This wrapper owns layout, style, the timer and the pause control.
 * Content comes in through props.
 */

export type CurrencySwapProps = {
    /** Prices to step through, for example "$99.00", "€99.00". */
    values: string[];
    /** Time between values in ms. Default 1400. */
    interval?: number;
    /** Accessible names for the pause control. */
    pauseLabel: string;
    playLabel: string;
    className?: string;
};

export function CurrencySwap({
    values,
    interval = 1400,
    pauseLabel,
    playLabel,
    className,
}: CurrencySwapProps): ReactElement {
    const [paused, setPaused] = useState(false);
    const index = useCycle(values.length, interval, paused);

    return (
        <div
            className={cn(
                'flex min-w-0 flex-col items-center gap-3 rounded-panel border border-border bg-surface-raised p-5 text-foreground',
                className,
            )}
        >
            <TextMorph className="font-sans text-[length:var(--torph-currency-size,2.25rem)] font-semibold leading-[1.35] text-foreground">
                {values[index]!}
            </TextMorph>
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
