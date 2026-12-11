'use client';

import { useRef, type ReactElement } from 'react';
import { useScenario } from '../../../_shared/preview-scenario';
import Demo from './demo';

// Gallery card only: picks EUR, JPY and GBP in turn, then back to USD, and repeats.
export default function InvoicePreview(): ReactElement {
    const ref = useRef<HTMLDivElement>(null);
    useScenario(ref, async (s) => {
        for (const position of [2, 3, 4, 1]) {
            await s.click(`[role="group"] button:nth-of-type(${position})`);
            await s.wait(1400);
        }
    });
    return (
        <div ref={ref}>
            <Demo />
        </div>
    );
}
