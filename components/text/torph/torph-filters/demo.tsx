'use client';

import { useEffect, useState, type ReactElement } from 'react';
import { Filters, usePrefersReducedMotion } from './index';

// Test data: the four filter labels and the timing. Not part of the component.
const LABELS = ['All Markets', 'Markets (1)', 'Markets (2)', 'Markets (3)'];
const INTERVAL = 1500;

// Reduced motion holds at the first label, so the text stays readable.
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

export default function FiltersDemo(): ReactElement {
    const index = useCycle(LABELS.length, INTERVAL);

    return (
        <div className="mx-auto flex min-h-[10rem] w-full max-w-[24rem] items-center justify-center rounded-panel border border-border bg-surface-raised p-6">
            <Filters label={LABELS[index]!} />
        </div>
    );
}
