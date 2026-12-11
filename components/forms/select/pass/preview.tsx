'use client';

import { useRef, type ReactElement } from 'react';
import { useScenario } from '../../../_shared/preview-scenario';
import Demo from './demo';

// Gallery card only: moves the seat to an exit-row seat, then an aisle seat, then back to 14C.
export default function PassPreview(): ReactElement {
    const ref = useRef<HTMLDivElement>(null);
    useScenario(ref, async (s) => {
        await s.wait(1200);
        await s.select('select', '12A');
        await s.wait(1400);
        await s.select('select', '13B');
        await s.wait(1300);
        await s.select('select', '14C');
        await s.wait(1000);
    });
    return (
        <div ref={ref}>
            <Demo />
        </div>
    );
}
