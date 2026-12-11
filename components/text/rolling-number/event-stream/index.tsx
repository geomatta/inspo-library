'use client';

import { useState, type ReactElement } from 'react';
import { RollingNumber } from '@kitlangton/rolling-number/react';
import '@kitlangton/rolling-number/styles.css';
import { cn } from '@/styles/utils';

/**
 * EventStream: a card with a BigInt event id that rolls when you step through events.
 * The library `@kitlangton/rolling-number` owns the rolling. This wrapper owns layout,
 * style and the previous/next state. Content comes in through props.
 */

export type EventStreamProps = {
    /** Card title (heading). */
    title: string;
    /** Small label above the number. */
    label: string;
    /** First value. Any bigint, no precision loss. */
    initialValue: bigint;
    previousLabel: string;
    nextLabel: string;
    /** Accessible names for the two buttons. */
    previousAriaLabel?: string;
    nextAriaLabel?: string;
    /** Roll duration in ms. Library default 500. */
    duration?: number;
    /** Vertical motion blur on the wheels. Default true, as in the source. */
    motionBlur?: boolean;
    /** BCP 47 locale for digit grouping. */
    locales?: string;
    onChange?: (value: bigint) => void;
    className?: string;
};

export function EventStream({
    title,
    label,
    initialValue,
    previousLabel,
    nextLabel,
    previousAriaLabel,
    nextAriaLabel,
    duration = 500,
    motionBlur = true,
    locales = 'en-US',
    onChange,
    className,
}: EventStreamProps): ReactElement {
    const [state, setState] = useState({ value: initialValue, animated: true });

    // A mouse or touch click has detail > 0 and animates. Keyboard activation has detail 0
    // and jumps, so repeated key presses stay instant.
    const step = (delta: bigint, detail: number): void => {
        const value = state.value + delta;
        setState({ value, animated: detail > 0 });
        onChange?.(value);
    };

    return (
        <article
            className={cn(
                'relative flex min-h-[11.5rem] min-w-0 flex-col gap-3 rounded-panel border border-border bg-surface-raised p-5 text-foreground',
                className,
            )}
        >
            <h2 className="text-xs text-muted">{title}</h2>
            <svg
                viewBox="0 0 240 80"
                aria-hidden="true"
                className="absolute right-4 top-3 h-[2.3rem] w-[6.9rem] text-muted"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <path d="M66 40h28m52 0h28" opacity=".5" />
                {[14, 94, 174].map((x, index) => (
                    <g key={x} opacity={index === 2 ? 1 : 0.55}>
                        <rect x={x} y="14" width="52" height="52" rx="8" />
                        <path d={`M${x + 14} 33h24m-24 9h24m-24 9h14`} />
                    </g>
                ))}
            </svg>
            <div className="mt-[1.125rem] min-w-0">
                <span className="text-xs text-muted">{label}</span>
                <div
                    className="flex items-center text-[length:var(--event-stream-number-size,clamp(0.9375rem,2vw,1.375rem))] font-medium leading-[1.25] tracking-tight tabular-nums"
                    style={{ fontVariantNumeric: 'tabular-nums' }}
                >
                    <RollingNumber
                        locales={locales}
                        duration={duration}
                        motionBlur={motionBlur}
                        value={state.value}
                        animated={state.animated}
                    />
                </div>
            </div>
            <div className="mt-auto flex gap-[1.125rem]">
                <button
                    type="button"
                    aria-label={previousAriaLabel}
                    onClick={(event) => step(-1n, event.detail)}
                    className="inline-flex min-h-11 items-center rounded-control px-1 text-xs text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                    {previousLabel}
                </button>
                <button
                    type="button"
                    aria-label={nextAriaLabel}
                    onClick={(event) => step(1n, event.detail)}
                    className="inline-flex min-h-11 items-center rounded-control px-1 text-xs text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                    {nextLabel}
                </button>
            </div>
        </article>
    );
}
