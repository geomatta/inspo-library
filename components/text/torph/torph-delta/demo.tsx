'use client';

import { useEffect, useState, type ReactElement } from 'react';
import { Delta, usePrefersReducedMotion } from './index';

// Test data: the five figures and the timing. Not part of the component.
// U+2212, not a hyphen: it is the width of the plus it replaces.
const DELTAS = ['+2.4%', '−0.8%', '+11.2%', '0.0%', '−13.6%'];
const INTERVAL = 1600;

// Reduced motion holds at the first figure, so the value stays readable.
function useCycle(length: number, interval: number): number {
    const [index, setIndex] = useState(0);
    const reducedMotion = usePrefersReducedMotion();

    useEffect(() => {
        if (reducedMotion) return;
        const id = window.setInterval(() => setIndex((i) => (i + 1) % length), interval);
        return () => window.clearInterval(id);
    }, [length, interval, reducedMotion]);

    return index;
}

export default function DeltaDemo(): ReactElement {
    const index = useCycle(DELTAS.length, INTERVAL);

    return (
        <div className="mx-auto flex min-h-[10rem] w-full max-w-[24rem] items-center justify-center rounded-panel border border-border bg-surface-raised p-6">
            <Delta value={DELTAS[index]!} />
        </div>
    );
}
