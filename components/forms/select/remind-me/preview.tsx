'use client';

import { useRef, type ReactElement } from 'react';
import { useScenario } from '../../../_shared/preview-scenario';
import Demo from './demo';

// Gallery card only: changes the reminder delay so the clock time updates, then returns to 15 minutes.
export default function RemindMePreview(): ReactElement {
    const ref = useRef<HTMLDivElement>(null);
    useScenario(ref, async (s) => {
        await s.wait(1200);
        await s.select('select', '60');
        await s.wait(1300);
        await s.select('select', '240');
        await s.wait(1300);
        await s.select('select', '15');
        await s.wait(1000);
    });
    return (
        <div ref={ref}>
            <Demo />
        </div>
    );
}
