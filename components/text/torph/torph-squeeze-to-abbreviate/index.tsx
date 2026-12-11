'use client';

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactElement } from 'react';
import { TextMorph } from 'torph/react';
import { useWebHaptics } from 'web-haptics/react';
import { cn } from '@/styles/utils';

/**
 * Squeeze to abbreviate: one phrase in several forms, longest to shortest. Squeeze the column
 * with the handle and the phrase abbreviates to fit, morphing between forms. The type never
 * distorts, because squashed prose reads as broken.
 * The library `torph` owns the morph. This wrapper owns the spring and the drag.
 * Content comes in through props.
 */

const FRAME = 1000 / 60;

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

/** Each string's natural width, measured once in the reference element's own type. */
const measureForms = (reference: HTMLElement, forms: string[]): number[] => {
    const probe = document.createElement('span');
    const style = getComputedStyle(reference);
    Object.assign(probe.style, {
        position: 'absolute',
        visibility: 'hidden',
        whiteSpace: 'pre',
        fontFamily: style.fontFamily,
        fontSize: style.fontSize,
        fontWeight: style.fontWeight,
        letterSpacing: style.letterSpacing,
        fontVariantNumeric: style.fontVariantNumeric,
    });
    reference.parentElement!.appendChild(probe);
    const widths = forms.map((text) => {
        probe.textContent = text;
        return probe.getBoundingClientRect().width;
    });
    probe.remove();
    return widths;
};

// The longest form that still fits the width.
const formFor = (widths: number[], width: number): number => {
    const i = widths.findIndex((natural) => natural <= width);
    return i < 0 ? widths.length - 1 : i;
};

export type SqueezeToAbbreviateProps = {
    /** The same phrase written from longest to shortest. */
    forms: string[];
    /** Spring stiffness per fixed step. Default 0.22. */
    stiffness?: number;
    /** Spring damping per fixed step. Default 0.66. */
    damping?: number;
    /** Time between idle moves in ms. Default 3000. */
    interval?: number;
    /** Accessible name of the handle. */
    label: string;
    className?: string;
};

export function SqueezeToAbbreviate({
    forms,
    stiffness = 0.22,
    damping = 0.66,
    interval = 3000,
    label,
    className,
}: SqueezeToAbbreviateProps): ReactElement {
    const [form, setForm] = useState(0);
    const [taken, setTaken] = useState(false);
    const reducedMotion = usePrefersReducedMotion();
    const { trigger } = useWebHaptics();

    const cellRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLSpanElement>(null);

    const state = useRef({
        width: 0,
        vel: 0,
        target: 0,
        grabbed: false,
        from: 0,
        widths: [] as number[],
        form: 0,
        wide: true,
    });

    const wake = useMotionLoop(() => {
        const cell = cellRef.current;
        const text = textRef.current;
        if (!cell || !text) return null;

        const s = state.current;
        s.widths = measureForms(text, forms);
        s.width = s.target = s.widths[0]! + 16;

        const lowest = (): number => s.widths[s.widths.length - 1]!;
        const highest = (): number => s.widths[0]! + 24;

        return {
            step: () => {
                if (s.grabbed) return true;

                s.vel = (s.vel + (s.target - s.width) * stiffness) * damping;
                s.width += s.vel;

                if (Math.abs(s.vel) < 0.05 && Math.abs(s.target - s.width) < 0.2) {
                    s.width = s.target;
                    s.vel = 0;
                    return false;
                }
                return true;
            },
            paint: () => {
                s.width = clamp(s.width, lowest(), highest());
                cell.style.width = `${s.width}px`;

                // No squashing here: prose that distorts reads as broken, not as rubber.
                const next = formFor(s.widths, s.width);
                if (next === s.form) return;
                s.form = next;
                setForm(next);
                trigger('selection');
            },
        };
    });

    useEffect(() => {
        if (taken || reducedMotion) return;
        const id = window.setInterval(() => {
            const s = state.current;
            s.wide = !s.wide;
            s.target = s.wide ? s.widths[0]! + 24 : s.widths[s.widths.length - 1]!;
            wake();
        }, interval);
        return () => window.clearInterval(id);
    }, [taken, reducedMotion, wake, interval]);

    const release = (): void => {
        const s = state.current;
        if (!s.grabbed) return;
        s.grabbed = false;
        s.target = s.width;
        wake();
    };

    return (
        <div className={cn('flex h-[var(--torph-squeeze-height,4rem)] items-stretch', className)}>
            {/* The cell is content-box, so the narrowest form ends flush with its right edge. */}
            <div
                ref={cellRef}
                className="box-content flex items-center overflow-hidden rounded-l-panel border border-r-0 border-border bg-surface-sunken px-3.5"
            >
                <span
                    ref={textRef}
                    className="inline-flex text-[length:var(--torph-squeeze-size,1rem)] font-medium leading-[1.25] whitespace-nowrap text-foreground"
                >
                    <TextMorph>{forms[form]!}</TextMorph>
                </span>
            </div>

            <span
                role="slider"
                tabIndex={0}
                aria-label={label}
                aria-orientation="horizontal"
                aria-valuemin={0}
                aria-valuemax={forms.length - 1}
                aria-valuenow={forms.length - 1 - form}
                aria-valuetext={forms[form]!}
                className="relative w-3 flex-none cursor-ew-resize touch-none rounded-r-panel bg-border outline-offset-2 before:absolute before:inset-y-0 before:-inset-x-4 before:content-[''] after:absolute after:top-1/2 after:left-1/2 after:h-4 after:w-0.5 after:-translate-x-1/2 after:-translate-y-1/2 after:rounded-pill after:bg-muted after:content-[''] hover:after:bg-accent focus-visible:outline-2 focus-visible:outline-accent"
                onKeyDown={(event) => {
                    const step = event.key === 'ArrowLeft' ? -24 : event.key === 'ArrowRight' ? 24 : 0;
                    if (!step) return;
                    event.preventDefault();
                    const s = state.current;
                    setTaken(true);
                    s.target = s.width + step;
                    wake();
                }}
                onPointerDown={(event) => {
                    event.currentTarget.setPointerCapture(event.pointerId);
                    const s = state.current;
                    setTaken(true);
                    s.grabbed = true;
                    s.from = event.clientX - s.width;
                    wake();
                }}
                onPointerMove={(event) => {
                    const s = state.current;
                    if (!s.grabbed) return;
                    s.width = event.clientX - s.from;
                }}
                onPointerUp={release}
                onPointerCancel={release}
            />
        </div>
    );
}
