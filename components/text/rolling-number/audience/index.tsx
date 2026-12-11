'use client';

import '@kitlangton/rolling-number/styles.css';
import './audience.css';
import { RollingNumber } from '@kitlangton/rolling-number/react';
import { useState, useSyncExternalStore, type CSSProperties, type ReactElement } from 'react';
import { cn } from '@/styles/utils';
import { springEasing } from '../_shared/spring';

const QUERY = '(prefers-reduced-motion: reduce)';

function subscribe(cb: () => void): () => void {
    const media = matchMedia(QUERY);
    media.addEventListener('change', cb);
    return () => media.removeEventListener('change', cb);
}

// Bar heights in a 240 x 80 box. The last bar is the highlighted one.
const HEIGHTS = [20, 32, 25, 46, 38, 60, 72];

export interface AudienceProps {
    /** Heading shown in the card. */
    title: string;
    /** Label above the number. */
    label: string;
    /** Number before the jump. */
    baseValue: number;
    /** Number after the jump. */
    viralValue: number;
    /** Button text while at `baseValue`. */
    viralLabel: string;
    /** Button text while at `viralValue`. */
    resetLabel: string;
    /** Roll and bar transition duration in ms. Default 500. */
    duration?: number;
    /** Vertical motion blur on the digits. Default true. */
    motionBlur?: boolean;
    /** Number format locale. */
    locales?: string;
    /** Called with the new value on each toggle. */
    onChange?: (value: number) => void;
    className?: string;
}

export function Audience({
    title,
    label,
    baseValue,
    viralValue,
    viralLabel,
    resetLabel,
    duration = 500,
    motionBlur = true,
    locales,
    onChange,
    className,
}: AudienceProps): ReactElement {
    const reduced = useSyncExternalStore(subscribe, () => matchMedia(QUERY).matches, () => false);
    const [growth, setGrowth] = useState({ value: baseValue, animated: true });
    const active = growth.value > baseValue;
    const animated = !reduced && growth.animated;
    const style = {
        '--audience-duration': `${duration}ms`,
        '--audience-ease': springEasing(duration),
    } as CSSProperties;

    return (
        <article
            style={style}
            className={cn(
                'flex min-h-[13rem] min-w-0 flex-col gap-3 rounded-panel border border-border bg-surface-sunken p-5 text-foreground',
                className,
            )}
        >
            <h2 className="text-xs text-muted">{title}</h2>
            <div className="min-w-0">
                <span className="text-xs text-muted">{label}</span>
                <div className="max-w-full text-[length:var(--audience-number-size,2.25rem)] leading-[1.25] font-medium tracking-[-0.055em] tabular-nums">
                    <RollingNumber
                        locales={locales}
                        duration={duration}
                        motionBlur={motionBlur}
                        value={growth.value}
                        animated={animated}
                    />
                </div>
            </div>
            <svg viewBox="0 0 240 80" preserveAspectRatio="none" data-part="bars" data-animated={animated} aria-hidden="true">
                <path d="M0 76h240" stroke="currentColor" opacity=".35" />
                {HEIGHTS.map((height, index) => (
                    <rect
                        key={index}
                        x={7 + index * 33}
                        y={76 - height}
                        width="18"
                        height={height}
                        rx="2"
                        fill="currentColor"
                        opacity={index === HEIGHTS.length - 1 ? 1 : 0.3}
                        style={{ transform: `scaleY(${active ? 1 : 0.45})` }}
                    />
                ))}
            </svg>
            <div className="mt-auto flex">
                <button
                    type="button"
                    className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-control border border-border bg-surface-raised px-4 text-xs text-foreground outline-offset-2 focus-visible:outline-2 focus-visible:outline-accent forced-colors:border-[ButtonText]"
                    onClick={(event) => {
                        const value = growth.value === baseValue ? viralValue : baseValue;
                        setGrowth({ value, animated: event.detail > 0 });
                        onChange?.(value);
                    }}
                >
                    {active ? resetLabel : viralLabel}
                </button>
            </div>
        </article>
    );
}
