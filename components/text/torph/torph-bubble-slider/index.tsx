'use client';

import {
    useCallback,
    useEffect,
    useRef,
    useState,
    useSyncExternalStore,
    type ReactElement,
} from 'react';
import { TextMorph } from 'torph/react';
import { useWebHaptics } from 'web-haptics/react';
import { cn } from '@/styles/utils';
import './bubble-slider.css';

/**
 * Bubble slider: a value in a bubble that rides above the thumb and leans as it moves.
 * The library `torph` (TextMorph) morphs the digits. This wrapper owns the track, the
 * pendulum physics, autoplay and the native range input underneath. Content comes in through props.
 */

const REDUCED_QUERY = '(prefers-reduced-motion: reduce)';

function usePrefersReducedMotion(): boolean {
    return useSyncExternalStore(
        (notify) => {
            const media = window.matchMedia(REDUCED_QUERY);
            media.addEventListener('change', notify);
            return () => media.removeEventListener('change', notify);
        },
        () => window.matchMedia(REDUCED_QUERY).matches,
        () => false,
    );
}

// Fixed-step loop: a 120 Hz display integrates like a 60 Hz one, and it parks between gestures.
const FRAME = 1000 / 60;

type Motion = {
    /** One fixed step. `false` parks the loop until the next wake. */
    step: () => boolean;
    paint: () => void;
};

function useMotionLoop(setup: () => Motion | null): () => void {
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
}

const GLIDE = 0.09; // Share of the way to the next preset covered per frame
const THUMB = 18; // The input's own thumb is sized to match, so both map a pointer alike

// A bob on a spring pinned to the thumb: how far it trails is how far it leans.
const STIFFNESS = 0.16;
const DAMPING = 0.67;
const MAX_TILT = 28;
const SOFT = 30; // px of trail at one radian of tanh, past it the lean saturates

type Bob = { x: number; lag: number; vel: number };

const thumbX = (value: number, max: number, width: number): number =>
    THUMB / 2 + (value / max) * Math.max(0, width - THUMB);

const swing = (bob: Bob): void => {
    bob.vel = (bob.vel + (bob.x - bob.lag) * STIFFNESS) * DAMPING;
    bob.lag += bob.vel;
};

const settled = (bob: Bob): boolean => Math.abs(bob.vel) < 0.02 && Math.abs(bob.x - bob.lag) < 0.05;

const tiltOf = (bob: Bob): number => MAX_TILT * Math.tanh((bob.lag - bob.x) / SOFT);

const stretchOf = (bob: Bob): number => Math.min(Math.abs(bob.vel) * 0.006, 0.13);

const bubbleTransform = (tilt: number, stretch: number): string =>
    `translateX(-50%) rotate(${tilt}deg) scale(${1 - stretch * 0.7}, ${1 + stretch})`;

export type BubbleSliderProps = {
    /** Preset values the demo cycles through. The first is the start value. */
    values: readonly number[];
    /** Upper end of the range. Lower end is 0. Default 100. */
    max?: number;
    /** Time between presets in ms. Default 1700. */
    autoplayMs?: number;
    /** Format shown in the bubble and announced. Default `72%`. */
    format?: (value: number) => string;
    /** Accessible name of the range input. */
    label: string;
    /** Called when the user moves the slider. */
    onChange?: (value: number) => void;
    className?: string;
};

const defaultFormat = (value: number): string => `${value}%`;

export function BubbleSlider({
    values,
    max = 100,
    autoplayMs = 1700,
    format = defaultFormat,
    label,
    onChange,
    className,
}: BubbleSliderProps): ReactElement {
    const first = values[0] ?? 0;
    const [value, setValue] = useState(first);
    const [taken, setTaken] = useState(false);
    const reducedMotion = usePrefersReducedMotion();
    const { trigger } = useWebHaptics();

    const trackRef = useRef<HTMLDivElement>(null);
    const fillRef = useRef<HTMLDivElement>(null);
    const anchorRef = useRef<HTMLDivElement>(null);
    const bubbleRef = useRef<HTMLDivElement>(null);

    const state = useRef({
        bob: { x: 0, lag: 0, vel: 0 },
        value: first,
        play: first,
        to: first,
        still: false,
        width: 0,
        max,
    });

    const wake = useMotionLoop(() => {
        const track = trackRef.current;
        const fill = fillRef.current;
        const anchor = anchorRef.current;
        const bubble = bubbleRef.current;
        if (!track || !fill || !anchor || !bubble) return null;

        const s = state.current;
        s.width = track.offsetWidth;
        s.bob.x = thumbX(s.play, s.max, s.width);
        s.bob.lag = s.bob.x;

        return {
            step: () => {
                // The value eases rather than cuts, so the bob is thrown by the travel, not by the jump.
                s.play += (s.to - s.play) * GLIDE;
                if (s.still || Math.abs(s.to - s.play) < 0.05) s.play = s.to;
                s.bob.x = thumbX(s.play, s.max, s.width);
                swing(s.bob);

                if (s.still) {
                    s.bob.lag = s.bob.x;
                    s.bob.vel = 0;
                    return false;
                }
                if (s.play !== s.to || !settled(s.bob)) return true;
                s.bob.lag = s.bob.x;
                s.bob.vel = 0;
                return false;
            },
            paint: () => {
                const shown = Math.round(s.play);
                if (shown !== s.value) {
                    s.value = shown;
                    setValue(shown);
                }
                anchor.style.transform = `translateX(${s.bob.x}px)`;
                bubble.style.transform = bubbleTransform(tiltOf(s.bob), stretchOf(s.bob));
                fill.style.transform = `scaleX(${s.width ? s.bob.x / s.width : 0})`;
            },
        };
    });

    useEffect(() => {
        state.current.still = reducedMotion;
        wake();
    }, [reducedMotion, wake]);

    useEffect(() => {
        const track = trackRef.current;
        if (!track) return;
        const observer = new ResizeObserver(([entry]) => {
            const s = state.current;
            s.width = entry!.contentRect.width;
            s.bob.x = thumbX(s.play, s.max, s.width);
            // A reflow is not a drag: the bubble is carried, not thrown.
            s.bob.lag = s.bob.x;
            s.bob.vel = 0;
            wake();
        });
        observer.observe(track);
        return () => observer.disconnect();
    }, [wake]);

    useEffect(() => {
        if (taken || reducedMotion || values.length < 2) return;
        let step = 0;
        const id = window.setInterval(() => {
            step = (step + 1) % values.length;
            state.current.to = values[step]!;
            wake();
        }, autoplayMs);
        return () => window.clearInterval(id);
    }, [taken, reducedMotion, values, autoplayMs, wake]);

    return (
        <div data-torph="bubble-slider" className={cn(className)}>
            <div data-part="track" ref={trackRef}>
                <div data-part="fill" ref={fillRef} />

                <input
                    data-part="input"
                    type="range"
                    min={0}
                    max={max}
                    value={value}
                    aria-label={label}
                    aria-valuetext={format(value)}
                    onChange={(event) => {
                        const next = Number(event.target.value);
                        if (next !== value) void trigger('selection');
                        const s = state.current;
                        s.play = s.to = s.value = next;
                        setTaken(true);
                        setValue(next);
                        onChange?.(next);
                        wake();
                    }}
                />

                <div data-part="anchor" ref={anchorRef}>
                    <span data-part="thumb" />
                    <div data-part="bubble" ref={bubbleRef}>
                        <span data-part="value">
                            <TextMorph>{format(value)}</TextMorph>
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}
