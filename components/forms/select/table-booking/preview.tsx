'use client';

import { useRef, type ReactElement } from 'react';
import { useScenario } from '../../../_shared/preview-scenario';
import Demo from './demo';

// Gallery card only: picks the day tile 4, then 6, then back to tomorrow.
export default function TableBookingPreview(): ReactElement {
    const ref = useRef<HTMLDivElement>(null);
    useScenario(ref, async (s) => {
        await s.wait(1000);
        await s.select('select', '4');
        await s.wait(1500);
        await s.select('select', '6');
        await s.wait(1500);
        await s.select('select', '1');
        await s.wait(1200);
    });
    return (
        <div ref={ref}>
            <Demo />
        </div>
    );
}
