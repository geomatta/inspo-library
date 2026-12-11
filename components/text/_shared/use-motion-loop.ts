'use client';

import { useCallback, useEffect, useRef } from 'react';

/** One simulation step is 1000 / 60 ms. */
export const FRAME = 1000 / 60;

/** `step` advances the simulation one frame and returns whether it is still moving. `paint` writes the result. */
export type Motion = { step: () => boolean; paint: () => void };

/**
 * A fixed-step animation loop on requestAnimationFrame. `setup` runs once on mount (keep what it
 * closes over in refs) and returns the Motion, or null to do nothing. The loop sleeps when `step`
 * returns false. The returned function wakes it again.
 */
export function useMotionLoop(setup: () => Motion | null): () => void {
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
