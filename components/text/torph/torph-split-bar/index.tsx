'use client';

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactElement } from 'react';
import { TextMorph } from 'torph/react';
import { useWebHaptics } from 'web-haptics/react';
import { cn } from '@/styles/utils';

/**
 * Split bar: two amounts that share a budget. Drag the grip and both values morph.
 * The library `torph` owns the morph. This wrapper owns the spring, the drag and the layout.
 * Content comes in through props.
 */

const FRAME = 1000 / 60;
const STIFFNESS = 0.24;
const DAMPING = 0.56;

const clamp = (value: number, min: number, max: number): number => Math.min(Math.max(value, min), max);

const subscribeReducedMotion = (onChange: () => void): (() => void) => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
};

const usePrefersReducedMotion = (): boolean =>
    useSyncExternalStore(
        subscribeReducedMotion,
        () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        () => false,
    );

type Motion = { step: () => boolean; paint: () => void };

// Fixed step, so a 120 Hz display integrates the same as a 60 Hz one. Parked between gestures.
const useMotionLoop = (setup: () => Motion | null): (() => void) => {
    const setupRef = useRef(setup);
    const wakeRef = useRef<() => void>(() => {});

    useEffect(() => {
        const motion = setupRef.current();
        if (!motion) return;

        let raf = 0;
        let last = 0;
        let acc = 0;
        let moving = true;

        const frame = (now: number): void => {
            acc = Math.min(acc + (now - last), 120);
            last = now;
            while (acc >= FRAME) {
                moving = motion.step();
                acc -= FRAME;
            }
            motion.paint();
            raf = moving ? requestAnimationFrame(frame) : 0;
        };

        wakeRef.current = () => {
            moving = true;
            if (raf) return;
            last = performance.now();
            acc = 0;
            raf = requestAnimationFrame(frame);
        };
        wakeRef.current();

        return () => {
            wakeRef.current = () => {};
            if (raf) cancelAnimationFrame(raf);
        };
    }, []);

    return useCallback(() => wakeRef.current(), []);
};

export type SplitBarProps = {
    /** Total shared between the two sides. */
    budget: number;
    /** Share of the budget on the left at start, 0 to 1. Default: first item of `splits`. */
    initialSplit?: number;
    /** Left shares the idle loop cycles through, each 0 to 1. Empty array turns the loop off. */
    splits?: number[];
    /** Smallest share either side can reach. Default 0.14. */
    minShare?: number;
    /** Time between idle moves in ms. Default 2600. */
    interval?: number;
    /** Turns an amount into text. Default: dollar sign and grouped digits. */
    format?: (amount: number) => string;
    /** Accessible name of the grip. */
    label: string;
    className?: string;
};

const defaultFormat = (amount: number): string => `$${amount.toLocaleString('en')}`;

const sideClass =
    'flex min-w-0 items-center overflow-hidden px-3.5 text-[length:var(--torph-split-bar-size,1.375rem)] font-[700] leading-[1.25] tabular-nums whitespace-nowrap';

export function SplitBar({
    budget,
    initialSplit,
    splits = [],
    minShare = 0.14,
    interval = 2600,
    format = defaultFormat,
    label,
    className,
}: SplitBarProps): ReactElement {
    const start = initialSplit ?? splits[0] ?? 0.5;
    const [split, setSplit] = useState(start);
    const [taken, setTaken] = useState(false);
    const reducedMotion = usePrefersReducedMotion();
    const { trigger } = useWebHaptics();

    const barRef = useRef<HTMLDivElement>(null);
    const leftRef = useRef<HTMLDivElement>(null);
    const rightRef = useRef<HTMLDivElement>(null);

    const state = useRef({ split: start, vel: 0, target: start, grabbed: false, shown: start, step: 0 });

    const wake = useMotionLoop(() => {
        const left = leftRef.current;
        const right = rightRef.current;
        if (!left || !right) return null;
        const s = state.current;

        return {
            step: () => {
                if (s.grabbed) return true;
                s.vel = (s.vel + (s.target - s.split) * STIFFNESS) * DAMPING;
                s.split += s.vel;
                if (Math.abs(s.vel) < 0.0004 && Math.abs(s.target - s.split) < 0.001) {
                    s.split = s.target;
                    s.vel = 0;
                    return false;
                }
                return true;
            },
            paint: () => {
                s.split = clamp(s.split, minShare, 1 - minShare);
                left.style.flexGrow = `${s.split}`;
                right.style.flexGrow = `${1 - s.split}`;

                const next = Math.round(s.split * 100) / 100;
                if (next === s.shown) return;
                s.shown = next;
                setSplit(next);
            },
        };
    });

    useEffect(() => {
        if (taken || reducedMotion || splits.length === 0) return;
        const id = window.setInterval(() => {
            const s = state.current;
            s.step += 1;
            s.target = splits[s.step % splits.length]!;
            wake();
        }, interval);
        return () => window.clearInterval(id);
    }, [taken, reducedMotion, splits, interval, wake]);

    const release = (): void => {
        const s = state.current;
        if (!s.grabbed) return;
        s.grabbed = false;
        s.target = s.split;
        trigger('selection');
        wake();
    };

    const left = Math.round(budget * split);

    return (
        <div
            ref={barRef}
            className={cn('flex h-[4rem] w-full items-stretch', className)}
            role="group"
            aria-label={label}
        >
            <div
                ref={leftRef}
                style={{ flexGrow: start }}
                className={cn(sideClass, 'justify-start rounded-l-panel bg-accent text-accent-foreground')}
            >
                <TextMorph>{format(left)}</TextMorph>
            </div>

            <span
                role="slider"
                tabIndex={0}
                aria-label={label}
                aria-orientation="horizontal"
                aria-valuemin={0}
                aria-valuemax={budget}
                aria-valuenow={left}
                aria-valuetext={`${format(left)} and ${format(budget - left)}`}
                className="relative w-3 flex-none cursor-col-resize touch-none bg-surface-raised outline-offset-2 before:absolute before:inset-y-0 before:-inset-x-4 before:content-[''] after:absolute after:top-1/2 after:left-1/2 after:h-6 after:w-0.5 after:-translate-x-1/2 after:-translate-y-1/2 after:rounded-pill after:bg-muted after:content-[''] focus-visible:outline-2 focus-visible:outline-accent"
                onKeyDown={(event) => {
                    const step = event.key === 'ArrowLeft' ? -0.04 : event.key === 'ArrowRight' ? 0.04 : 0;
                    if (!step) return;
                    event.preventDefault();
                    const s = state.current;
                    setTaken(true);
                    s.target = clamp(s.target + step, minShare, 1 - minShare);
                    wake();
                }}
                onPointerDown={(event) => {
                    event.currentTarget.setPointerCapture(event.pointerId);
                    setTaken(true);
                    state.current.grabbed = true;
                    wake();
                }}
                onPointerMove={(event) => {
                    const bar = barRef.current;
                    const s = state.current;
                    if (!bar || !s.grabbed) return;
                    const rect = bar.getBoundingClientRect();
                    s.split = clamp((event.clientX - rect.left) / rect.width, minShare, 1 - minShare);
                }}
                onPointerUp={release}
                onPointerCancel={release}
            />

            <div
                ref={rightRef}
                style={{ flexGrow: 1 - start }}
                className={cn(sideClass, 'justify-end rounded-r-panel bg-border text-foreground')}
            >
                <TextMorph>{format(budget - left)}</TextMorph>
            </div>
        </div>
    );
}
