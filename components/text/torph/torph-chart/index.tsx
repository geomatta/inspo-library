'use client';

import {
    useEffect,
    useState,
    useSyncExternalStore,
    type KeyboardEvent,
    type ReactElement,
} from 'react';
import { TextMorph } from 'torph/react';
import { odometer } from 'torph/plugins/odometer';
import { cn } from '@/styles/utils';

/**
 * Chart: a bar chart with a big readout. The figure rolls like an odometer as you
 * scrub across the bars. The library `torph` (odometer plugin) owns the roll. This wrapper
 * owns the bars, the scrub, the keyboard and the autoplay. Content comes in through props.
 */

const REDUCED_QUERY = '(prefers-reduced-motion: reduce)';

function subscribeReduced(onChange: () => void): () => void {
    const query = window.matchMedia(REDUCED_QUERY);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
}

function usePrefersReducedMotion(): boolean {
    return useSyncExternalStore(
        subscribeReduced,
        () => window.matchMedia(REDUCED_QUERY).matches,
        () => false,
    );
}

// Created once: the plugin list must keep the same identity between renders.
const ROLL = [odometer()];

// The spring the source passes to the readout, copied exactly.
const SPRING = { stiffness: 150, damping: 19, mass: 1.2 };

export type ChartItem = { label: string; value: number };

export type ChartProps = {
    /** One bar per item. */
    data: readonly ChartItem[];
    /** Text of the big readout for one item, for example "$9,210". */
    formatValue: (item: ChartItem) => string;
    /** Text of the caption under the readout, for example "December revenue". */
    formatCaption: (item: ChartItem) => string;
    /** Accessible name of the bar slider. */
    sliderLabel: string;
    /** Milliseconds between autoplay steps. Default 1100. */
    interval?: number;
    className?: string;
};

export function Chart({
    data,
    formatValue,
    formatCaption,
    sliderLabel,
    interval = 1100,
    className,
}: ChartProps): ReactElement {
    const last = data.length - 1;
    const max = Math.max(...data.map((d) => d.value));
    const [active, setActive] = useState(last);
    const [taken, setTaken] = useState(false);
    const reducedMotion = usePrefersReducedMotion();

    // Autoplays until touched, then hands over rather than fighting the pointer.
    useEffect(() => {
        if (taken || reducedMotion || data.length < 2) return;
        const id = window.setInterval(() => setActive((i) => (i + 1) % data.length), interval);
        return () => window.clearInterval(id);
    }, [taken, reducedMotion, data.length, interval]);

    const clamp = (index: number): number => Math.min(last, Math.max(0, index));

    const select = (index: number): void => {
        setTaken(true);
        setActive(clamp(index));
    };

    const scrub = (clientX: number, el: HTMLElement): void => {
        const rect = el.getBoundingClientRect();
        select(Math.floor(((clientX - rect.left) / rect.width) * data.length));
    };

    const onKeyDown = (event: KeyboardEvent): void => {
        const keys: Record<string, number> = {
            ArrowLeft: active - 1,
            ArrowDown: active - 1,
            ArrowRight: active + 1,
            ArrowUp: active + 1,
            Home: 0,
            End: last,
        };
        const next = keys[event.key];
        if (next === undefined) return;
        event.preventDefault();
        select(next);
    };

    const current = data[active]!;

    return (
        <div className={cn('flex w-full flex-col justify-between gap-6 p-5', className)}>
            <div className="flex flex-col items-start">
                <TextMorph
                    ease={SPRING}
                    plugins={ROLL}
                    className="text-xl font-semibold leading-[1.15] text-foreground"
                >
                    {formatValue(current)}
                </TextMorph>
                <span className="text-[0.6875rem] font-medium leading-[1.25] text-muted">
                    <TextMorph duration={100}>{formatCaption(current)}</TextMorph>
                </span>
            </div>

            <div
                role="slider"
                tabIndex={0}
                aria-label={sliderLabel}
                aria-valuemin={0}
                aria-valuemax={last}
                aria-valuenow={active}
                aria-valuetext={`${current.label}, ${formatValue(current)}`}
                onKeyDown={onKeyDown}
                onPointerDown={(e) => scrub(e.clientX, e.currentTarget)}
                // Touch drags belong to the page scroll; a finger selects on tap.
                onPointerMove={(e) => {
                    if (e.pointerType === 'touch') return;
                    scrub(e.clientX, e.currentTarget);
                }}
                className="flex h-14 cursor-ew-resize touch-pan-y items-end gap-[0.1875rem] focus-visible:rounded-control focus-visible:outline-2 focus-visible:outline-offset-[0.375rem] focus-visible:outline-accent"
            >
                {data.map((item, i) => (
                    <span
                        key={item.label}
                        aria-hidden="true"
                        data-active={i === active}
                        className={cn(
                            'min-w-0 flex-1 rounded-t-[0.125rem] transition-colors duration-150 motion-reduce:transition-none',
                            i === active
                                ? 'bg-[var(--torph-chart-active,var(--color-foreground))]'
                                : 'bg-[var(--torph-chart-bar,var(--color-border))]',
                        )}
                        style={{ height: `${(item.value / max) * 100}%` }}
                    />
                ))}
            </div>
        </div>
    );
}
