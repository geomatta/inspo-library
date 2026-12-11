'use client';

import { useEffect, useMemo, useState, useSyncExternalStore, type ReactElement } from 'react';
import { TextMorph } from 'torph/react';
import { odometer } from 'torph/plugins/odometer';
import { cn } from '@/styles/utils';

/**
 * Earned: a balance that accrues interest and rolls like an odometer, once a second.
 * The library `torph` and its `odometer` plugin own the roll. This wrapper owns
 * layout, style and the accrual. Content comes in through props.
 */

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

export function usePrefersReducedMotion(): boolean {
    return useSyncExternalStore(
        (notify) => {
            const query = window.matchMedia(REDUCED_MOTION);
            query.addEventListener('change', notify);
            return () => query.removeEventListener('change', notify);
        },
        () => window.matchMedia(REDUCED_MOTION).matches,
        () => false,
    );
}

const SECONDS_PER_YEAR = 31_536_000;

export type EarnedProps = {
    /** Starting balance. */
    deposit: number;
    /** Yearly rate as a fraction, for example 0.0418 for 4.18 percent. */
    apy: number;
    /** Caption under the figure. */
    caption: string;
    /** Text before the figure. Default "$". */
    prefix?: string;
    /** Fraction digits. Default 8: a per-second rate is invisible at two. */
    fractionDigits?: number;
    locales?: string;
    /** Roll time in ms. Default 950. */
    duration?: number;
    /** CSS easing for the roll. Default the source curve. */
    ease?: string;
    /** Time between updates in ms. Default 1000. */
    tickMs?: number;
    className?: string;
};

export function Earned({
    deposit,
    apy,
    caption,
    prefix = '$',
    fractionDigits = 8,
    locales = 'en',
    duration = 950,
    ease = 'cubic-bezier(0.42, 0, 0.58, 1)',
    tickMs = 1000,
    className,
}: EarnedProps): ReactElement {
    const [earned, setEarned] = useState(0);
    const reducedMotion = usePrefersReducedMotion();
    const plugins = useMemo(() => [odometer()], []);
    const perSecond = (deposit * apy) / SECONDS_PER_YEAR;

    // Accrual is client-only, so the server and the first client paint agree.
    useEffect(() => {
        if (reducedMotion) return;
        const started = Date.now();
        const id = window.setInterval(
            () => setEarned(((Date.now() - started) / 1000) * perSecond),
            tickMs,
        );
        return () => window.clearInterval(id);
    }, [reducedMotion, perSecond, tickMs]);

    const figure = (deposit + earned).toLocaleString(locales, {
        minimumFractionDigits: fractionDigits,
        maximumFractionDigits: fractionDigits,
    });

    return (
        <div className={cn('flex flex-col items-center gap-1.5 text-right', className)}>
            <TextMorph
                ease={ease}
                duration={duration}
                plugins={plugins}
                className="text-[length:var(--earned-figure-size,1.5rem)] font-semibold leading-[1.35] tabular-nums text-foreground"
            >
                {`${prefix}${figure}`}
            </TextMorph>
            <span className="text-[0.6875rem] font-medium leading-[1.25] text-muted">{caption}</span>
        </div>
    );
}
