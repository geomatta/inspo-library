'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactElement } from 'react';
import { RollingNumber } from '@kitlangton/rolling-number/react';
import '@kitlangton/rolling-number/styles.css';
import { cn } from '@/styles/utils';

/**
 * Revenue: the "Revenue" card of the Rolling Number demo. A currency amount that
 * rolls when it changes and flashes briefly when it goes up. The rolling comes
 * from `@kitlangton/rolling-number`. The flash is a Web Animations API colour fade.
 */

export type RevenueProps = {
    /** Amount in whole currency units. */
    value: number;
    /** ISO 4217 code. Default USD. */
    currency?: string;
    /** Intl locale, for example "en-US". */
    locales?: string | string[];
    /** Card heading, for example "Revenue". */
    heading: string;
    /** Roll with motion. Pass false for keyboard-driven or bulk changes. Default true. */
    animated?: boolean;
    /** Flash the number when the value increases. Default true. */
    flash?: boolean;
    /** Roll duration in ms. Default 500. */
    duration?: number;
    motionBlur?: boolean;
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

export function Revenue({
    value,
    currency = 'USD',
    locales,
    heading,
    animated = true,
    flash = true,
    duration = 500,
    motionBlur = true,
    className,
}: RevenueProps): ReactElement {
    const reduced = usePrefersReducedMotion();
    const number = useRef<HTMLDivElement>(null);
    const running = useRef<Animation | null>(null);
    const previous = useRef(value);

    // Flash on an increase. A new change cancels the running flash first.
    useEffect(() => {
        const increased = value > previous.current;
        previous.current = value;
        running.current?.cancel();
        running.current = null;
        const element = number.current;
        if (!increased || !flash || !animated || reduced || typeof element?.animate !== 'function') return;
        const animation = element.animate(
            [{ color: 'var(--revenue-flash)' }, { color: 'var(--revenue-ink)' }],
            { duration: 1800, easing: 'ease-out' },
        );
        running.current = animation;
        animation.onfinish = () => {
            if (running.current === animation) running.current = null;
        };
    }, [value, flash, animated, reduced]);

    useEffect(() => () => running.current?.cancel(), []);

    const style = {
        '--revenue-ink': 'var(--color-foreground)',
        '--revenue-flash': 'var(--color-accent)',
    } as CSSProperties;

    return (
        <article
            style={style}
            className={cn(
                'flex min-h-[13rem] w-full max-w-[var(--revenue-width,20rem)] flex-col gap-3 rounded-panel border border-border bg-surface-raised p-5',
                className,
            )}
        >
            <h2 className="text-xs text-muted">{heading}</h2>
            <div
                ref={number}
                className="mt-auto text-[2rem] font-medium leading-[1.25] tracking-[-0.055em] text-[var(--revenue-ink)] [font-variant-numeric:tabular-nums]"
            >
                <RollingNumber
                    value={value}
                    locales={locales}
                    format={{ style: 'currency', currency, maximumFractionDigits: 0 }}
                    duration={duration}
                    motionBlur={motionBlur}
                    animated={animated && !reduced}
                />
            </div>
        </article>
    );
}
