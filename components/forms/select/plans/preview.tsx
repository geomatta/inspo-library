'use client';

import { useRef, type ReactElement } from 'react';
import { useScenario } from '../../../_shared/preview-scenario';
import Demo from './demo';

// Gallery card only: switches the currency so the tier prices change, then returns to EUR.
export default function PlansPreview(): ReactElement {
    const ref = useRef<HTMLDivElement>(null);
    useScenario(ref, async (s) => {
        await s.wait(1200);
        await s.select('select', 'USD');
        await s.wait(1300);
        await s.select('select', 'JPY');
        await s.wait(1300);
        await s.select('select', 'INR');
        await s.wait(1300);
        await s.select('select', 'EUR');
        await s.wait(1000);
    });
    return (
        <div ref={ref}>
            <Demo />
        </div>
    );
}
