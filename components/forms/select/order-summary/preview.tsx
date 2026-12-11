'use client';

import { useRef, type ReactElement } from 'react';
import { useScenario } from '../../../_shared/preview-scenario';
import Demo from './demo';

// Gallery card only: switches the delivery option so the total and arrival note change, then restores it.
export default function OrderSummaryPreview(): ReactElement {
    const ref = useRef<HTMLDivElement>(null);
    useScenario(ref, async (s) => {
        await s.wait(1200);
        await s.select('select', '12');
        await s.wait(1400);
        await s.select('select', '0');
        await s.wait(1400);
        await s.select('select', '3.5');
        await s.wait(1000);
    });
    return (
        <div ref={ref}>
            <Demo />
        </div>
    );
}
