'use client';

import { useRef, type ReactElement } from 'react';
import { useScenario } from '../../../_shared/preview-scenario';
import Demo from './demo';

// Gallery card only: changes the hour, then the minutes, then returns to 07:30 and repeats.
export default function AlarmDialPreview(): ReactElement {
    const ref = useRef<HTMLDivElement>(null);
    useScenario(ref, async (s) => {
        await s.wait(1200);
        await s.select('select[data-part="hours"]', '9');
        await s.wait(1100);
        await s.select('select[data-part="mins"]', '45');
        await s.wait(1300);
        await s.select('select[data-part="hours"]', '23');
        await s.wait(1300);
        await s.select('select[data-part="hours"]', '7');
        await s.select('select[data-part="mins"]', '30');
        await s.wait(1000);
    });
    return (
        <div ref={ref}>
            <Demo />
        </div>
    );
}
