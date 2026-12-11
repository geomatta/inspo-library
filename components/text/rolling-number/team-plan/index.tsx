'use client';

import '@kitlangton/rolling-number/styles.css';
import './team-plan.css';
import { spring, springEasing, Track } from '../_shared/spring';
import { RollingNumber } from '@kitlangton/rolling-number/react';
import { useId, useLayoutEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactElement } from 'react';
import { cn } from '@/styles/utils';

const QUERY = '(prefers-reduced-motion: reduce)';

function subscribe(cb: () => void): () => void {
    const media = matchMedia(QUERY);
    media.addEventListener('change', cb);
    return () => media.removeEventListener('change', cb);
}

function Avatar(): ReactElement {
    return (
        <svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
            <circle cx="16" cy="12" r="4.5" />
            <path d="M7 28a9 9 0 0 1 18 0" />
        </svg>
    );
}

export interface TeamPlanProps {
    /** Heading shown in the card. */
    title: string;
    /** Text after the price, for example the billing period. */
    priceSuffix: string;
    /** Label of the seats slider. */
    seatsLabel: string;
    /** Price of one seat, in the unit of `currency`. */
    pricePerSeat: number;
    /** ISO currency code for the price. */
    currency: string;
    /** Starting number of seats. */
    initialSeats: number;
    /** Slider range. Default 1 to 24. */
    min?: number;
    max?: number;
    /** Avatars shown before the "+N" counter. Default 5. */
    maxAvatars?: number;
    /** Roll and transition duration in ms. Default 500. */
    duration?: number;
    /** Vertical motion blur on the digits. Default true. */
    motionBlur?: boolean;
    /** Number format locale. */
    locales?: string;
    /** Called when the seat count changes. */
    onSeatsChange?: (seats: number) => void;
    className?: string;
}

export function TeamPlan({
    title,
    priceSuffix,
    seatsLabel,
    pricePerSeat,
    currency,
    initialSeats,
    min = 1,
    max = 24,
    maxAvatars = 5,
    duration = 500,
    motionBlur = true,
    locales,
    onSeatsChange,
    className,
}: TeamPlanProps): ReactElement {
    const id = useId();
    const reduced = useSyncExternalStore(subscribe, () => matchMedia(QUERY).matches, () => false);
    const [seats, setSeats] = useState({ value: initialSeats, animated: true });
    const pointer = useRef(false);
    const priceBox = useRef<HTMLDivElement>(null);
    const suffix = useRef<HTMLSpanElement>(null);
    const animated = !reduced && seats.animated;
    const animatedRef = useRef(animated);
    useLayoutEffect(() => {
        animatedRef.current = animated;
    });
    const shared = { locales, duration, motionBlur, animated };

    // The suffix follows the price edge: when the price width changes it glides from the old edge to the new one.
    useLayoutEffect(() => {
        const box = priceBox.current;
        const el = suffix.current;
        if (!box || !el || typeof ResizeObserver !== 'function') return;
        const track = new Track(el, 'transform');
        const translate = (x: number): string => `translateX(${x}px)`;
        const media = matchMedia(QUERY);
        let previous: number | undefined;
        const observer = new ResizeObserver(([entry]) => {
            if (!entry) return;
            const width = entry.contentRect.width;
            const before = previous;
            previous = width;
            if (before === undefined || before === width) return;
            if (!animatedRef.current || media.matches) {
                track.set(0, translate);
                return;
            }
            const current = track.read();
            track.play(spring(current.position + before - width, 0, current.velocity, duration), translate);
        });
        const preference = (): void => {
            if (media.matches) track.set(0, translate);
        };
        observer.observe(box);
        media.addEventListener('change', preference);
        return () => {
            observer.disconnect();
            track.cancel();
            media.removeEventListener('change', preference);
        };
    }, [duration]);

    const avatars = Array.from({ length: maxAvatars }, (_, index) => index);
    const style = {
        '--team-plan-duration': `${duration}ms`,
        '--team-plan-ease': springEasing(duration),
    } as CSSProperties;

    return (
        <article
            style={style}
            className={cn(
                'flex min-h-[15rem] min-w-0 flex-col gap-3 rounded-panel border border-border bg-surface-sunken p-5 text-foreground',
                className,
            )}
        >
            <h2 className="text-xs text-muted">{title}</h2>
            <div data-part="stack" className="mt-1.5 flex min-h-[2.125rem] items-center" aria-hidden="true" data-animated={animated}>
                {avatars.map((index) => (
                    <span data-part="avatar" key={index} data-present={index < seats.value}>
                        <Avatar />
                    </span>
                ))}
                <span data-part="extra" className="text-xs text-muted" data-present={seats.value > maxAvatars}>
                    +<RollingNumber {...shared} value={Math.max(0, seats.value - maxAvatars)} />
                </span>
            </div>
            <div className="mt-0.5 flex min-w-0 items-baseline gap-3">
                <div
                    ref={priceBox}
                    className="text-[length:var(--team-plan-number-size,2.25rem)] leading-[1.25] font-medium tracking-[-0.055em] tabular-nums"
                >
                    <RollingNumber
                        {...shared}
                        value={seats.value * pricePerSeat}
                        format={{ style: 'currency', currency, maximumFractionDigits: 0 }}
                    />
                </div>
                <span ref={suffix} className="flex-none text-xs text-muted">
                    {priceSuffix}
                </span>
            </div>
            <div className="mt-auto flex min-h-11 items-center justify-between gap-5">
                <label htmlFor={id} className="flex items-center gap-2 text-xs whitespace-nowrap text-muted">
                    {seatsLabel}
                    <output htmlFor={id} className="min-w-[2ch] text-foreground">
                        <RollingNumber {...shared} value={seats.value} />
                    </output>
                </label>
                <input
                    id={id}
                    type="range"
                    min={min}
                    max={max}
                    value={seats.value}
                    className="h-11 w-[min(15rem,70%)] min-w-0 cursor-pointer accent-accent outline-offset-2 focus-visible:outline-2 focus-visible:outline-accent"
                    onPointerDown={() => {
                        pointer.current = true;
                    }}
                    onPointerUp={() => {
                        pointer.current = false;
                    }}
                    onPointerCancel={() => {
                        pointer.current = false;
                    }}
                    onBlur={() => {
                        pointer.current = false;
                    }}
                    onKeyDown={() => {
                        pointer.current = false;
                    }}
                    onChange={(event) => {
                        const value = Number(event.target.value);
                        setSeats({ value, animated: pointer.current });
                        onSeatsChange?.(value);
                    }}
                />
            </div>
        </article>
    );
}
