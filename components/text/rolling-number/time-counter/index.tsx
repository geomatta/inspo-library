'use client';

import { useEffect, useState, type CSSProperties, type ReactElement } from 'react';
import { RollingNumber } from '@kitlangton/rolling-number/react';
import '@kitlangton/rolling-number/styles.css';
import './time-counter.css';
import { cn } from '@/styles/utils';

/**
 * TimeCounter: the hero "Time on this page" counter of the Rolling Number demo.
 * The rolling digits come from `@kitlangton/rolling-number`. This wrapper owns
 * the clock, the unit format, the layout and the reduced motion fallback.
 */

const milliseconds: Intl.NumberFormatOptions = {
    style: 'unit',
    unit: 'millisecond',
    unitDisplay: 'short',
    maximumFractionDigits: 0,
};

export type TimeCounterProps = {
    /** Text read by screen readers before the value. */
    label: string;
    /** Clock refresh in ms. The source uses 33. */
    tickMs?: number;
    /** Roll duration in ms. Default 500. */
    duration?: number;
    /** Soft vertical blur while digits roll. Default true, as in the source. */
    motionBlur?: boolean;
    direction?: 'auto' | 'up' | 'down';
    locales?: string | string[];
    className?: string;
};

function usePrefersReducedMotion(): boolean {
    const [reduced, setReduced] = useState(false);
    useEffect(() => {
        const media = matchMedia('(prefers-reduced-motion: reduce)');
        const read = () => setReduced(media.matches);
        read();
        media.addEventListener('change', read);
        return () => media.removeEventListener('change', read);
    }, []);
    return reduced;
}

export function TimeCounter({
    label,
    tickMs = 33,
    duration = 500,
    motionBlur = true,
    direction = 'auto',
    locales,
    className,
}: TimeCounterProps): ReactElement {
    const [elapsed, setElapsed] = useState(0);
    const reduced = usePrefersReducedMotion();

    useEffect(() => {
        const start = performance.now();
        const tick = () => {
            if (document.hidden) return;
            setElapsed(Math.floor(performance.now() - start));
        };
        const timer = setInterval(tick, tickMs);
        document.addEventListener('visibilitychange', tick);
        return () => {
            clearInterval(timer);
            document.removeEventListener('visibilitychange', tick);
        };
    }, [tickMs]);

    const style = {
        '--time-counter-size': 'clamp(3rem, 12.4vw, 9rem)',
        '--time-counter-unit': 'var(--color-muted)',
    } as CSSProperties;

    return (
        <div
            data-time-counter=""
            role="timer"
            aria-live="off"
            style={style}
            className={cn(
                'flex w-full justify-center py-9 font-medium text-foreground',
                '[font-size:var(--time-counter-size)] leading-[1.25] tracking-[-0.065em] [font-variant-numeric:tabular-nums_lining-nums]',
                className,
            )}
        >
            <span className="sr-only">{label} </span>
            <span className="flex max-w-full shrink-0 [justify-content:safe_center] px-[0.08em] pb-[0.12em] pt-[0.05em]">
                <RollingNumber
                    value={elapsed}
                    locales={locales}
                    format={milliseconds}
                    duration={duration}
                    animated={!reduced}
                    motionBlur={motionBlur}
                    direction={direction}
                    className="shrink-0"
                />
            </span>
        </div>
    );
}
