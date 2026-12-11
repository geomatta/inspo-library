'use client';

import './torph-pull-to-count.css';
import {
    useCallback,
    useEffect,
    useRef,
    useState,
    useSyncExternalStore,
    type KeyboardEvent,
    type ReactElement,
} from 'react';
import { TextMorph } from 'torph/react';
import { useWebHaptics } from 'web-haptics/react';
import { cn } from '@/styles/utils';

/**
 * Pull to count: a chip you drag sideways like a rubber band. The longer you hold the pull,
 * the faster the number counts. The library `torph` owns the number morph. This wrapper owns
 * layout, style and the spring physics. Content comes in through props.
 */

const REDUCED = '(prefers-reduced-motion: reduce)';

const subscribeReduced = (onChange: () => void): (() => void) => {
    const query = window.matchMedia(REDUCED);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
};

const usePrefersReducedMotion = (): boolean =>
    useSyncExternalStore(
        subscribeReduced,
        () => window.matchMedia(REDUCED).matches,
        () => false,
    );

const FRAME = 1000 / 60;

const clamp = (value: number, min: number, max: number): number =>
    Math.min(Math.max(value, min), max);

type Motion = {
    /** One fixed step. `false` parks the loop until the next wake. */
    step: () => boolean;
    paint: () => void;
};

// Fixed step, so a 120 Hz display integrates the same as a 60 Hz one, and parked
// between gestures rather than holding a frame loop open while at rest.
const useMotionLoop = (setup: () => Motion | null): (() => void) => {
    // Read once, on mount: everything it closes over that changes lives in a ref.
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

const PULL_LIMIT = 74; // px of travel before the rubber band saturates
const PULL_RATE = 30; // units per second at a full pull
const PULL_STIFFNESS = 0.3;
const PULL_DAMPING = 0.55;
const HELLO = 34; // px of nudge on mount, so it wobbles without counting

const signed = (value: number): string => (value < 0 ? `−${Math.abs(value)}` : `${value}`);

const KEY_STEPS: Record<string, number> = {
    ArrowLeft: -1,
    ArrowDown: -1,
    ArrowRight: 1,
    ArrowUp: 1,
    PageDown: -25,
    PageUp: 25,
};

export type PullToCountProps = {
    /** Accessible name of the counter. */
    label: string;
    /** Lowest value. Default -199. */
    min?: number;
    /** Highest value. Default 999. */
    max?: number;
    /** Called when the value changes. */
    onChange?: (value: number) => void;
    className?: string;
};

export function PullToCount({
    label,
    min = -199,
    max = 999,
    onChange,
    className,
}: PullToCountProps): ReactElement {
    const [value, setValue] = useState(0);
    const reducedMotion = usePrefersReducedMotion();
    const { trigger } = useWebHaptics();

    const chipRef = useRef<HTMLDivElement>(null);

    const state = useRef({
        offset: 0,
        vel: 0,
        grabbed: false,
        from: 0,
        count: 0,
        value: 0,
        reduced: false,
        min,
        max,
        onChange,
    });

    useEffect(() => {
        state.current.min = min;
        state.current.max = max;
        state.current.onChange = onChange;
    }, [min, max, onChange]);

    const wake = useMotionLoop(() => {
        const chip = chipRef.current;
        if (!chip) return null;
        const s = state.current;

        return {
            step: () => {
                if (s.grabbed) {
                    // Quadratic, so a short pull stays precise and a long one flies.
                    const pull = s.offset / PULL_LIMIT;
                    s.count = clamp(
                        s.count + (Math.sign(pull) * pull * pull * PULL_RATE) / 60,
                        s.min,
                        s.max,
                    );
                    return true;
                }

                if (s.reduced) {
                    s.offset = 0;
                    s.vel = 0;
                    return false;
                }

                s.vel = (s.vel - s.offset * PULL_STIFFNESS) * PULL_DAMPING;
                s.offset += s.vel;

                if (Math.abs(s.vel) < 0.05 && Math.abs(s.offset) < 0.1) {
                    s.offset = 0;
                    s.vel = 0;
                    return false;
                }
                return true;
            },
            paint: () => {
                const t = Math.abs(s.offset) / PULL_LIMIT;
                chip.style.transform = `translateX(${s.offset}px) scale(${1 + t * 0.22}, ${1 - t * 0.13})`;

                const next = Math.round(s.count);
                if (next === s.value) return;
                s.value = next;
                setValue(next);
                s.onChange?.(next);
                trigger('selection');
            },
        };
    });

    useEffect(() => {
        state.current.reduced = reducedMotion;
        if (reducedMotion) return;
        state.current.offset = HELLO;
        wake();
    }, [reducedMotion, wake]);

    const nudge = (units: number): void => {
        const s = state.current;
        s.count = clamp(s.count + units, s.min, s.max);
        s.value = Math.round(s.count);
        setValue(s.value);
        s.onChange?.(s.value);
        trigger('selection');
    };

    const onKeyDown = (event: KeyboardEvent): void => {
        const step = KEY_STEPS[event.key];
        if (step === undefined) return;
        event.preventDefault();
        nudge(step);
    };

    return (
        <div data-torph-pull-to-count="" className={cn(className)}>
            <div data-part="track">
                <div data-part="rail" aria-hidden="true">
                    <span data-part="notch" />
                </div>

                <div
                    data-part="chip"
                    ref={chipRef}
                    role="spinbutton"
                    tabIndex={0}
                    aria-label={label}
                    aria-valuemin={min}
                    aria-valuemax={max}
                    aria-valuenow={value}
                    onKeyDown={onKeyDown}
                    onPointerDown={(event) => {
                        event.currentTarget.setPointerCapture(event.pointerId);
                        const s = state.current;
                        s.grabbed = true;
                        s.from = event.clientX - s.offset;
                        s.vel = 0;
                        s.count = s.value;
                        wake();
                    }}
                    onPointerMove={(event) => {
                        const s = state.current;
                        if (!s.grabbed) return;
                        const raw = event.clientX - s.from;
                        // Rubber band: past the limit the pull keeps giving, the travel does not.
                        s.offset = PULL_LIMIT * Math.tanh(raw / PULL_LIMIT);
                    }}
                    onPointerUp={() => {
                        state.current.grabbed = false;
                        wake();
                    }}
                    onPointerCancel={() => {
                        state.current.grabbed = false;
                        wake();
                    }}
                >
                    <span data-part="value">
                        <TextMorph>{signed(value)}</TextMorph>
                    </span>
                </div>
            </div>
        </div>
    );
}
