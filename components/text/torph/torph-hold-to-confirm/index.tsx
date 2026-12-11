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

/**
 * Hold to confirm: a button you press and hold. A fill grows across it while you hold,
 * and the label morphs through the steps ("Hold to Delete", "Holding to Delete",
 * "Deleting", "Deleted"). Let go early and the fill drains. The library `torph` owns the
 * morph and `web-haptics` owns the tap feedback. This wrapper owns the hold logic, the
 * fill and the press scale. Content comes in through props.
 */

const REDUCED = '(prefers-reduced-motion: reduce)';

function usePrefersReducedMotion(): boolean {
    return useSyncExternalStore(
        (notify) => {
            const query = window.matchMedia(REDUCED);
            query.addEventListener('change', notify);
            return () => query.removeEventListener('change', notify);
        },
        () => window.matchMedia(REDUCED).matches,
        () => false,
    );
}

const FRAME = 1000 / 60;

// Fixed-step loop: a 120Hz display integrates the same as a 60Hz one, and the loop
// parks between gestures instead of holding a frame loop open at rest.
type Motion = {
    /** One fixed step. `false` parks the loop until the next wake. */
    step: () => boolean;
    paint: () => void;
};

function useMotionLoop(setup: () => Motion | null): () => void {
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
}

export type HoldStep = {
    /** Progress (0 to 1) at which this label starts to show. The first step uses 0. */
    at: number;
    label: string;
};

export type HoldToConfirmProps = {
    /** Labels by progress, in ascending `at` order. The first entry must have `at: 0`. */
    steps: readonly HoldStep[];
    /** Frames (at 60 per second) to hold for a full fill. Default 200, about 3.3 s. */
    holdFrames?: number;
    /** Progress lost per frame when let go early. Default 0.14. */
    releaseRate?: number;
    /** Frames the finished state stays before it offers itself again. Default 70. */
    restFrames?: number;
    /** Demo only: hold by itself every N ms until the user touches it. 0 turns it off. */
    autoHoldEvery?: number;
    /** Called once each time the fill completes. */
    onConfirm?: () => void;
    className?: string;
};

const labelAt = (steps: readonly HoldStep[], progress: number): string => {
    for (let i = steps.length - 1; i >= 0; i -= 1) {
        if (progress >= steps[i]!.at) return steps[i]!.label;
    }
    return steps[0]?.label ?? '';
};

export function HoldToConfirm({
    steps,
    holdFrames = 200,
    releaseRate = 0.14,
    restFrames = 70,
    autoHoldEvery = 0,
    onConfirm,
    className,
}: HoldToConfirmProps): ReactElement {
    const [label, setLabel] = useState(() => labelAt(steps, 0));
    const [taken, setTaken] = useState(false);
    const reducedMotion = usePrefersReducedMotion();
    const { trigger } = useWebHaptics();

    const buttonRef = useRef<HTMLButtonElement>(null);
    const fillRef = useRef<HTMLSpanElement>(null);

    const state = useRef({
        progress: 0,
        press: 0,
        held: false,
        rest: 0,
        label: labelAt(steps, 0),
        steps,
        holdFrames,
        releaseRate,
        restFrames,
        reduced: false,
        onConfirm,
    });

    useEffect(() => {
        Object.assign(state.current, {
            steps,
            holdFrames,
            releaseRate,
            restFrames,
            reduced: reducedMotion,
            onConfirm,
        });
    }, [steps, holdFrames, releaseRate, restFrames, reducedMotion, onConfirm]);

    const wake = useMotionLoop(() => {
        const button = buttonRef.current;
        const fill = fillRef.current;
        if (!button || !fill) return null;
        const s = state.current;

        return {
            step: () => {
                s.press += ((s.held ? 1 : 0) - s.press) * 0.3;

                if (s.rest > 0) {
                    s.rest -= 1;
                    if (s.rest === 0) s.progress = 0;
                    return true;
                }

                if (s.held) {
                    s.progress = Math.min(1, s.progress + 1 / s.holdFrames);
                    // Done: it holds the outcome for a beat rather than snapping back.
                    if (s.progress === 1) {
                        s.held = false;
                        s.rest = s.restFrames;
                        s.onConfirm?.();
                    }
                    return true;
                }

                s.progress = Math.max(0, s.progress - s.releaseRate);
                return s.progress > 0 || s.press > 0.01;
            },
            paint: () => {
                button.style.transform = s.reduced ? '' : `scale(${1 - s.press * 0.04})`;
                fill.style.transform = `scaleX(${s.progress})`;

                const next = labelAt(s.steps, s.progress);
                if (next === s.label) return;
                s.label = next;
                setLabel(next);
                trigger('selection');
            },
        };
    });

    useEffect(() => {
        if (taken || reducedMotion || autoHoldEvery <= 0) return;
        const id = window.setInterval(() => {
            state.current.held = true;
            wake();
        }, autoHoldEvery);
        return () => window.clearInterval(id);
    }, [taken, reducedMotion, autoHoldEvery, wake]);

    const press = (): void => {
        const s = state.current;
        setTaken(true);
        if (s.rest > 0) return;
        s.held = true;
        wake();
    };

    const lift = (): void => {
        state.current.held = false;
        wake();
    };

    return (
        <button
            type="button"
            ref={buttonRef}
            onPointerDown={(event) => {
                event.currentTarget.setPointerCapture(event.pointerId);
                press();
            }}
            onPointerUp={lift}
            onPointerCancel={lift}
            onPointerLeave={lift}
            onKeyDown={(event) => {
                if (event.key !== ' ' && event.key !== 'Enter') return;
                event.preventDefault();
                press();
            }}
            onKeyUp={lift}
            onBlur={lift}
            className={cn(
                'relative min-h-11 cursor-pointer touch-none select-none overflow-hidden rounded-[var(--hold-to-confirm-radius,0.875rem)] bg-surface-sunken px-6 py-3 text-foreground transition-colors hover:bg-border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
                className,
            )}
        >
            <span
                ref={fillRef}
                aria-hidden="true"
                className="absolute inset-0 origin-left scale-x-0 bg-[var(--hold-to-confirm-fill,color-mix(in_srgb,var(--color-danger)_35%,transparent))]"
            />
            <TextMorph className="relative text-[length:var(--hold-to-confirm-size,0.9375rem)] font-semibold leading-[1.25]">
                {label}
            </TextMorph>
        </button>
    );
}
