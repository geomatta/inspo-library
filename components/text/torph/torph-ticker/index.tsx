'use client';

import {
    useEffect,
    useId,
    useRef,
    useState,
    useSyncExternalStore,
    type ReactElement,
} from 'react';
import { TextMorph } from 'torph/react';
import { cn } from '@/styles/utils';

/**
 * Ticker: a live sparkline that scrolls, with two figures that morph as samples arrive.
 * The library `torph` owns the morph of the figures. This wrapper owns the sampling,
 * the drawn line and the layout. Content comes in through props.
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

const WINDOW = 20; // Slots across the visible box
const POINTS = WINDOW + 2; // A spare at each end: the sample arriving, the one leaving
const SLOT = 100 / WINDOW; // viewBox units per slot
const SLOT_MS = 420; // One slot's travel: the scroll speed and the sampling rate
const TREND_GAIN = 1.6; // Slope worth full colour

// The spring the source passes to the change figure, copied exactly.
const SPRING = { stiffness: 150, damping: 19, mass: 1.2 };

const compact = (value: number): string =>
    value >= 1000 ? `${(value / 1000).toFixed(1)}K` : `${Math.round(value)}`;

const percent = (value: number): string => `${value > 0 ? '+' : ''}${value.toFixed(1)}%`;

// A Catmull-Rom spline: at this size a corner per sample reads as noise.
function spark(values: number[], min: number, max: number): string {
    const span = max - min || 1;
    const y = (i: number): number =>
        30 - ((values[Math.min(Math.max(i, 0), values.length - 1)]! - min) / span) * 28;

    let d = `M0 ${y(0).toFixed(2)}`;
    for (let i = 0; i < values.length - 1; i += 1) {
        const x = i * SLOT;
        const c1 = y(i) + (y(i + 1) - y(i - 1)) / 6;
        const c2 = y(i + 1) - (y(i + 2) - y(i)) / 6;
        d +=
            ` C${(x + SLOT / 3).toFixed(2)} ${c1.toFixed(2)}` +
            ` ${(x + (SLOT * 2) / 3).toFixed(2)} ${c2.toFixed(2)}` +
            ` ${(x + SLOT).toFixed(2)} ${y(i + 1).toFixed(2)}`;
    }
    return d;
}

// Fraction of the remaining distance to cover in `dt` ms, at time constant `tau`.
const chase = (dt: number, tau: number): number => 1 - Math.exp(-dt / tau);

// Closed back along the baseline, for the wash underneath.
const area = (line: string): string => `${line} L${((POINTS - 1) * SLOT).toFixed(2)} 32 L0 32 Z`;

// Least-squares slope across the window, as a fraction of the drawn height.
function trend(values: number[], min: number, max: number): number {
    const mid = (values.length - 1) / 2;
    let num = 0;
    let den = 0;
    for (let i = 0; i < values.length; i += 1) {
        num += (i - mid) * values[i]!;
        den += (i - mid) ** 2;
    }
    return ((num / den) * (values.length - 1)) / (max - min || 1);
}

// Mixes the neutral colour toward rising or falling by the slope. The source goes
// through white on a dark page; here the neutral is a token, so it works on a light one.
function tint(value: number): string {
    const target = value > 0 ? 'var(--torph-ticker-rising, var(--color-step-live))' : 'var(--torph-ticker-falling, var(--color-danger))';
    const k = Math.min(Math.abs(value) * TREND_GAIN, 1);
    return `color-mix(in srgb, ${target} ${(k * 100).toFixed(1)}%, var(--torph-ticker-neutral, var(--color-muted)))`;
}

export type TickerProps = {
    /** The figure the series wanders around. */
    baseline: number;
    /** Start value of the percent change. */
    initialChange: number;
    /** Caption under the first figure. */
    valueLabel: string;
    /** Caption under the second figure. */
    changeLabel: string;
    /** Accessible name for the group. */
    label: string;
    className?: string;
};

export function Ticker({
    baseline,
    initialChange,
    valueLabel,
    changeLabel,
    label,
    className,
}: TickerProps): ReactElement {
    // A shape rather than random values, so server and first client render agree.
    const [seed] = useState(() => {
        const values = Array.from({ length: POINTS }, (_, i) =>
            Math.round(baseline + Math.sin(i / 2.4) * baseline * 0.0857 + Math.sin(i / 1.1) * baseline * 0.0359),
        );
        const min = Math.min(...values);
        const max = Math.max(...values);
        return { values, min, max, line: spark(values, min, max), tint: tint(trend(values, min, max)) };
    });

    const [stats, setStats] = useState({ requests: baseline, change: initialChange });
    const reducedMotion = usePrefersReducedMotion();
    // Legal in a fragment reference, but not for anything reading it as a selector.
    const fillId = useId().replace(/:/g, '');

    const groupRef = useRef<SVGGElement>(null);
    const lineRef = useRef<SVGPathElement>(null);
    const areaRef = useRef<SVGPathElement>(null);
    const washTopRef = useRef<SVGStopElement>(null);
    const washFootRef = useRef<SVGStopElement>(null);

    // Not React state: re-rendering the card every frame would drag both morphs.
    const chart = useRef({
        values: [...seed.values],
        value: baseline,
        min: seed.min,
        max: seed.max,
        samples: 0,
        trend: trend(seed.values, seed.min, seed.max),
    });

    useEffect(() => {
        if (reducedMotion) return;

        let frame = 0;
        let last = performance.now();
        let carry = 0;
        let drift = 0;
        let changeDrift = 0;
        let painted = '';

        const sample = (): void => {
            const state = chart.current;

            // Most of the last step carries into this one, so the series moves in runs.
            drift = drift * 0.72 + (Math.random() - 0.5) * 0.02;

            state.value = Math.max(
                baseline * 0.131,
                Math.round(state.value * (1 + drift) + (baseline - state.value) * 0.04),
            );
            state.values = [...state.values.slice(1), state.value];
            state.samples += 1;

            // Half the rate: a figure changing every 420 ms is unreadable.
            if (state.samples % 2 === 0) {
                // Smoothed twice, so the value arcs and crosses zero.
                changeDrift = changeDrift * 0.8 + (Math.random() - 0.5) * 1.6;
                setStats((prev) => ({
                    requests: state.value,
                    change: prev.change * 0.9 + changeDrift,
                }));
            }
        };

        const draw = (now: number): void => {
            const state = chart.current;
            // Clamped so a backgrounded tab does not resume with one enormous step.
            const dt = Math.min(now - last, 64);
            carry += now - last;
            last = now;

            while (carry >= SLOT_MS) {
                carry -= SLOT_MS;
                sample();
            }

            const lo = Math.min(...state.values);
            const hi = Math.max(...state.values);

            // Outward briskly, inward gently.
            state.min += (lo - state.min) * chase(dt, lo < state.min ? 140 : 800);
            state.max += (hi - state.max) * chase(dt, hi > state.max ? 140 : 800);

            // Eased too: stepping the tint once a sample would read as a flicker.
            state.trend += (trend(state.values, state.min, state.max) - state.trend) * chase(dt, 500);

            const next = tint(state.trend);
            if (next !== painted) {
                painted = next;
                // Style properties, not attributes: the value uses var() and color-mix().
                if (lineRef.current) lineRef.current.style.stroke = next;
                if (washTopRef.current) washTopRef.current.style.stopColor = next;
                if (washFootRef.current) washFootRef.current.style.stopColor = next;
            }

            const line = spark(state.values, state.min, state.max);
            lineRef.current?.setAttribute('d', line);
            areaRef.current?.setAttribute('d', area(line));

            // Linear. A landing sample shifts the array left as this resets, on the
            // same frame, so the scroll has no seam.
            groupRef.current?.setAttribute(
                'transform',
                `translate(${(-(carry / SLOT_MS) * SLOT).toFixed(3)} 0)`,
            );

            frame = window.requestAnimationFrame(draw);
        };

        frame = window.requestAnimationFrame(draw);
        return () => window.cancelAnimationFrame(frame);
    }, [reducedMotion, baseline]);

    const captionClass = 'text-[0.6875rem] font-medium leading-[1.25] text-muted';
    const valueClass = 'text-xl font-semibold leading-[1.15] text-foreground';

    return (
        <div
            role="group"
            aria-label={label}
            className={cn('flex w-full flex-col gap-4 p-6', className)}
        >
            <svg
                viewBox="0 0 100 32"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="block h-[3.25rem] w-full"
            >
                <defs>
                    <linearGradient id={fillId} x1="0" y1="0" x2="0" y2="1">
                        <stop
                            ref={washTopRef}
                            offset="0%"
                            style={{ stopColor: seed.tint }}
                            stopOpacity="0.14"
                        />
                        <stop
                            ref={washFootRef}
                            offset="100%"
                            style={{ stopColor: seed.tint }}
                            stopOpacity="0"
                        />
                    </linearGradient>
                </defs>
                {/* Clipped at both ends, so a new sample scrolls in rather than appearing. */}
                <g ref={groupRef} transform="translate(0 0)">
                    <path ref={areaRef} d={area(seed.line)} fill={`url(#${fillId})`} />
                    <path
                        ref={lineRef}
                        d={seed.line}
                        fill="none"
                        style={{ stroke: seed.tint }}
                        strokeOpacity={0.7}
                        strokeWidth={1.5}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        // The viewBox is stretched, so the stroke would read thinner across than down.
                        vectorEffect="non-scaling-stroke"
                    />
                </g>
            </svg>
            <div className="flex items-end justify-between">
                <div className="flex flex-col items-start">
                    <TextMorph className={valueClass}>{compact(stats.requests)}</TextMorph>
                    <span className={captionClass}>{valueLabel}</span>
                </div>
                <div className="flex flex-col items-end text-right">
                    <TextMorph
                        className={valueClass}
                        style={{
                            color:
                                stats.change < 0
                                    ? 'var(--torph-ticker-falling, var(--color-danger))'
                                    : 'var(--torph-ticker-rising, var(--color-step-live))',
                        }}
                        ease={SPRING}
                    >
                        {percent(stats.change)}
                    </TextMorph>
                    <span className={captionClass}>{changeLabel}</span>
                </div>
            </div>
        </div>
    );
}
