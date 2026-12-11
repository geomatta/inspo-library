'use client';

import { useState, type CSSProperties, type ReactElement } from 'react';
import { RollingNumber } from '@kitlangton/rolling-number/react';
import '@kitlangton/rolling-number/styles.css';
import { cn } from '@/styles/utils';
import { springEasing } from '../_shared/spring';

/**
 * Weather: a city temperature that rolls when you warm it up or cool it down.
 * The library `@kitlangton/rolling-number` owns the rolling. This wrapper owns layout,
 * style, the signed temperature format and the trend tint. Content comes in through props.
 */

const temperature: Intl.NumberFormatOptions = {
    style: 'unit',
    unit: 'celsius',
    signDisplay: 'exceptZero',
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
};

type Trend = 'none' | 'warming' | 'cooling';

export type WeatherProps = {
    title: string;
    city: string;
    /** Start temperature in degrees Celsius. */
    initialValue: number;
    /** Degrees added or removed per click. Default 5. */
    step?: number;
    controlsLabel: string;
    coolLabel: string;
    warmLabel: string;
    duration?: number;
    motionBlur?: boolean;
    locales?: string;
    onChange?: (value: number) => void;
    className?: string;
};

export function Weather({
    title,
    city,
    initialValue,
    step = 5,
    controlsLabel,
    coolLabel,
    warmLabel,
    duration = 500,
    motionBlur = true,
    locales = 'en-US',
    onChange,
    className,
}: WeatherProps): ReactElement {
    const [state, setState] = useState<{ value: number; animated: boolean; trend: Trend }>({
        value: initialValue,
        animated: true,
        trend: 'none',
    });

    // Click has detail > 0 and animates. Keyboard activation has detail 0 and jumps.
    const change = (delta: number, trend: Trend, detail: number): void => {
        const value = state.value + delta;
        setState({ value, animated: detail > 0, trend });
        onChange?.(value);
    };

    const tint: Record<Trend, string> = {
        none: 'inherit',
        warming: 'var(--weather-warm, var(--color-accent))',
        cooling: 'var(--weather-cool, var(--color-step-reading))',
    };

    const buttonClass =
        'inline-flex size-11 items-center justify-center rounded-control bg-surface-sunken text-base text-foreground transition-colors hover:bg-border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

    return (
        <article
            data-temperature-trend={state.trend}
            className={cn(
                'relative flex min-h-[11.5rem] min-w-0 flex-col gap-3 rounded-panel border border-border bg-surface-raised p-5 text-foreground',
                className,
            )}
        >
            <h2 className="text-xs text-muted">{title}</h2>
            <svg
                viewBox="0 0 120 110"
                aria-hidden="true"
                className="absolute right-3.5 top-3 h-[3.125rem] w-[3.375rem] text-muted"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <path d="M33 73a16 16 0 0 1-1-32 23 23 0 0 1 43-6 19 19 0 1 1 10 38Z" />
                <path d="m42 84-3 8m22-8-3 8m22-8-3 8" opacity=".6" />
            </svg>
            <div className="mt-2">
                <span className="text-xs text-muted">{city}</span>
                <div
                    className="text-[length:var(--weather-number-size,2.25rem)] font-medium leading-[1.25] tracking-tight tabular-nums motion-reduce:transition-none"
                    style={
                        {
                            color: tint[state.trend],
                            transition: `color ${Math.round(duration * 0.65)}ms ${springEasing(duration)}`,
                        } as CSSProperties
                    }
                >
                    <RollingNumber
                        locales={locales}
                        duration={duration}
                        motionBlur={motionBlur}
                        value={state.value}
                        format={temperature}
                        animated={state.animated}
                    />
                </div>
            </div>
            <div role="group" aria-label={controlsLabel} className="mt-auto flex gap-2">
                <button
                    type="button"
                    aria-label={coolLabel}
                    onClick={(event) => change(-step, 'cooling', event.detail)}
                    className={buttonClass}
                >
                    <span aria-hidden="true">&minus;</span>
                </button>
                <button
                    type="button"
                    aria-label={warmLabel}
                    onClick={(event) => change(step, 'warming', event.detail)}
                    className={buttonClass}
                >
                    <span aria-hidden="true">+</span>
                </button>
            </div>
        </article>
    );
}
