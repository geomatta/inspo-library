'use client';

import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from './use-prefers-reduced-motion';

/**
 * Steps an index through 0..length-1 on an interval (ms).
 * It holds on the first item under reduced motion, when paused, or with fewer than two items.
 */
export function useCycle(length: number, interval: number, paused = false): number {
    const [index, setIndex] = useState(0);
    const reducedMotion = usePrefersReducedMotion();

    useEffect(() => {
        if (reducedMotion || paused || length < 2) return;
        const id = window.setInterval(() => setIndex((i) => (i + 1) % length), interval);
        return () => window.clearInterval(id);
    }, [length, interval, reducedMotion, paused]);

    return index % Math.max(length, 1);
}
