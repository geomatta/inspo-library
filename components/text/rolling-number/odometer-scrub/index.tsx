'use client';

import { useId, useRef, useState, type CSSProperties, type ReactElement } from 'react';
import { RollingNumber } from '@kitlangton/rolling-number/react';
import '@kitlangton/rolling-number/styles.css';
import { cn } from '@/styles/utils';

/**
 * OdometerScrub: a number whose wheels follow a range slider. Every input retargets
 * the wheels from their current speed. The rolling is done by `@kitlangton/rolling-number`.
 * This wrapper adds the layout and the slider logic. All copy and numbers come in as props.
 *
 * Own CSS variables (all optional):
 *   --odometer-scrub-size  font size of the number, default 2.25rem
 *   --odometer-scrub-blur  motion blur strength passed to the library (--rn-blur), default 2.4
 */

export type OdometerScrubProps = {
    /** Card heading. */
    heading: string;
    /** Label above the number. */
    metricLabel: string;
    /** Hint above the slider. */
    hint: string;
    /** Accessible name of the slider. */
    inputLabel: string;
    min: number;
    max: number;
    step?: number;
    /** Value at start. */
    defaultValue: number;
    /** Intl.NumberFormat options for the number. */
    format?: Intl.NumberFormatOptions;
    /** BCP 47 locale. */
    locales?: string;
    /** Roll time in ms. Capped at 160 while scrubbing, as in the source. Default 500. */
    duration?: number;
    motionBlur?: boolean;
    /** Heading element. Default h2. */
    headingAs?: 'h2' | 'h3' | 'h4';
    onValueChange?: (value: number) => void;
    className?: string;
};

export function OdometerScrub({
    heading,
    metricLabel,
    hint,
    inputLabel,
    min,
    max,
    step = 1,
    defaultValue,
    format,
    locales,
    duration = 500,
    motionBlur = true,
    headingAs: Heading = 'h2',
    onValueChange,
    className,
}: OdometerScrubProps): ReactElement {
    const id = useId();
    const [state, setState] = useState({ value: defaultValue, animated: true });
    // Only a pointer drag animates. Keyboard steps jump, so holding an arrow key never queues wheels.
    const scrubbing = useRef(false);
    const stop = () => {
        scrubbing.current = false;
    };

    return (
        <article
            aria-labelledby={`odo-${id}-h`}
            className={cn('flex min-w-0 flex-col gap-3 text-foreground', className)}
        >
            <Heading id={`odo-${id}-h`} className="text-xs text-muted">
                {heading}
            </Heading>
            <div className="min-w-0">
                <span className="text-xs text-muted">{metricLabel}</span>
                <div
                    className="max-w-full text-[length:var(--odometer-scrub-size,2.25rem)] font-regular leading-[1.25] tracking-[-0.055em] tabular-nums"
                    style={{ '--rn-blur': 'var(--odometer-scrub-blur, 2.4)' } as CSSProperties}
                >
                    <RollingNumber
                        value={state.value}
                        locales={locales}
                        format={format}
                        duration={Math.min(duration, 160)}
                        motionBlur={motionBlur}
                        animated={state.animated}
                    />
                </div>
            </div>
            <label htmlFor={`odo-${id}-in`} className="mt-auto flex flex-col gap-2.5">
                <span className="text-xs text-muted">{hint}</span>
                <input
                    id={`odo-${id}-in`}
                    type="range"
                    min={min}
                    max={max}
                    step={step}
                    value={state.value}
                    aria-label={inputLabel}
                    onPointerDown={() => {
                        scrubbing.current = true;
                    }}
                    onPointerUp={stop}
                    onPointerCancel={stop}
                    onBlur={stop}
                    onKeyDown={stop}
                    onChange={(event) => {
                        const value = Number(event.target.value);
                        setState({ value, animated: scrubbing.current });
                        onValueChange?.(value);
                    }}
                    className="h-11 w-full cursor-pointer touch-pan-y accent-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                />
            </label>
        </article>
    );
}
