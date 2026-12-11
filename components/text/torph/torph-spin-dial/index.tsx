'use client';

import {
    useCallback,
    useEffect,
    useRef,
    useState,
    useSyncExternalStore,
    type KeyboardEvent,
    type PointerEvent,
    type ReactElement,
} from 'react';
import { TextMorph, type TextMorphProps } from 'torph/react';
import { useWebHaptics } from 'web-haptics/react';
import { cn } from '@/styles/utils';
import './spin-dial.css';

/**
 * Spin dial: a round dial you turn or flick. The value sits in the middle and morphs with
 * the library `torph` (TextMorph). This wrapper owns the dial, the flick physics, the
 * detents, pointer and keyboard input. Content comes in through props.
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

const clamp = (value: number, min: number, max: number): number => Math.min(Math.max(value, min), max);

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

const STEP_DEG = 7; // One unit of value per this much turn
const FRICTION = 0.955;
const DETENT_VEL = 1.2; // Below this it stops coasting and homes to a notch
const DETENT_STIFFNESS = 0.22;
const DETENT_DAMPING = 0.6;
const BOUNCE = -0.4;
const FLICK = 26; // deg per frame, the nudge that shows a spin-down without a pointer

const KEY_STEPS: Record<string, number> = {
    ArrowLeft: -1,
    ArrowDown: -1,
    ArrowRight: 1,
    ArrowUp: 1,
    PageDown: -25,
    PageUp: 25,
};

const pointerAngle = (event: PointerEvent, element: HTMLElement): number => {
    const rect = element.getBoundingClientRect();
    return (
        (Math.atan2(
            event.clientY - (rect.top + rect.height / 2),
            event.clientX - (rect.left + rect.width / 2),
        ) *
            180) /
        Math.PI
    );
};

export type SpinDialProps = {
    /** Top of the range. Bottom is 0. Default 500. */
    max?: number;
    /** Accessible name of the dial. */
    label: string;
    /** Format shown in the middle and announced. Default `$120`. */
    format?: (value: number) => string;
    /** Torph morph timing. `ease` may be a string or a spring object. */
    duration?: TextMorphProps['duration'];
    ease?: TextMorphProps['ease'];
    /** Give the dial one flick on mount so it shows a spin-down. Default true. */
    introFlick?: boolean;
    /** Called when the value changes. */
    onChange?: (value: number) => void;
    className?: string;
};

const defaultFormat = (value: number): string => `$${value}`;

export function SpinDial({
    max = 500,
    label,
    format = defaultFormat,
    duration,
    ease,
    introFlick = true,
    onChange,
    className,
}: SpinDialProps): ReactElement {
    const [value, setValue] = useState(0);
    const reducedMotion = usePrefersReducedMotion();
    const { trigger } = useWebHaptics();

    const dialRef = useRef<HTMLDivElement>(null);
    const faceRef = useRef<HTMLDivElement>(null);

    const span = max * STEP_DEG;

    const state = useRef({
        angle: 0,
        vel: 0,
        grabbed: false,
        pointer: 0,
        value: 0,
        reduced: false,
        max,
        span,
    });

    const wake = useMotionLoop(() => {
        const face = faceRef.current;
        if (!face) return null;
        const s = state.current;

        return {
            step: () => {
                if (s.grabbed) return true;

                if (s.reduced) {
                    s.angle = clamp(Math.round(s.angle / STEP_DEG), 0, s.max) * STEP_DEG;
                    s.vel = 0;
                    return false;
                }

                if (Math.abs(s.vel) > DETENT_VEL) {
                    s.vel *= FRICTION;
                    s.angle += s.vel;
                    if (s.angle < 0 || s.angle > s.span) {
                        s.angle = clamp(s.angle, 0, s.span);
                        s.vel *= BOUNCE;
                    }
                    return true;
                }

                // Homing to the nearest notch is what makes a flick land rather than drift.
                const notch = clamp(Math.round(s.angle / STEP_DEG), 0, s.max) * STEP_DEG;
                s.vel = (s.vel + (notch - s.angle) * DETENT_STIFFNESS) * DETENT_DAMPING;
                s.angle += s.vel;

                if (Math.abs(s.vel) < 0.01 && Math.abs(notch - s.angle) < 0.05) {
                    s.angle = notch;
                    s.vel = 0;
                    return false;
                }
                return true;
            },
            paint: () => {
                face.style.transform = `rotate(${s.angle}deg)`;

                const next = clamp(Math.round(s.angle / STEP_DEG), 0, s.max);
                if (next === s.value) return;
                // Only while it is slow enough to feel: a spin-down would be a firehose.
                if (s.grabbed || Math.abs(s.vel) < DETENT_VEL) void trigger('selection');
                s.value = next;
                setValue(next);
                onChange?.(next);
            },
        };
    });

    useEffect(() => {
        state.current.reduced = reducedMotion;
        if (reducedMotion || !introFlick) return;
        state.current.vel = FLICK;
        wake();
    }, [reducedMotion, introFlick, wake]);

    const nudge = (units: number): void => {
        const s = state.current;
        s.angle = clamp(s.value + units, 0, s.max) * STEP_DEG;
        s.vel = 0;
        wake();
    };

    const onKeyDown = (event: KeyboardEvent): void => {
        const step = KEY_STEPS[event.key];
        if (step === undefined) return;
        event.preventDefault();
        nudge(step);
    };

    const release = (): void => {
        state.current.grabbed = false;
        wake();
    };

    return (
        <div data-torph="spin-dial" className={cn(className)}>
            <div
                data-part="dial"
                ref={dialRef}
                role="slider"
                tabIndex={0}
                aria-label={label}
                aria-valuemin={0}
                aria-valuemax={max}
                aria-valuenow={value}
                aria-valuetext={format(value)}
                onKeyDown={onKeyDown}
                onPointerDown={(event) => {
                    const dial = dialRef.current;
                    if (!dial) return;
                    event.currentTarget.setPointerCapture(event.pointerId);
                    const s = state.current;
                    s.grabbed = true;
                    s.pointer = pointerAngle(event, dial);
                    s.vel = 0;
                    wake();
                }}
                onPointerMove={(event) => {
                    const dial = dialRef.current;
                    const s = state.current;
                    if (!dial || !s.grabbed) return;
                    const angle = pointerAngle(event, dial);
                    // atan2 wraps at 180; the short way round is always the one turned.
                    let delta = angle - s.pointer;
                    if (delta > 180) delta -= 360;
                    if (delta < -180) delta += 360;
                    s.pointer = angle;
                    s.angle = clamp(s.angle + delta, 0, s.span);
                    s.vel = s.vel * 0.6 + delta * 0.4;
                }}
                onPointerUp={release}
                onPointerCancel={release}
            >
                <div data-part="face" ref={faceRef} aria-hidden="true" />
                <span data-part="value">
                    <TextMorph ease={ease} duration={duration}>
                        {format(value)}
                    </TextMorph>
                </span>
            </div>
        </div>
    );
}
