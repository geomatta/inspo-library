'use client';

import { useRef, type ReactElement } from 'react';
import { useScenario } from '../../../_shared/preview-scenario';
import Demo from './demo';

// Gallery card only: marks two tasks done (the list re-sorts, progress grows), then resets them.
export default function WeekTasksPreview(): ReactElement {
    const ref = useRef<HTMLDivElement>(null);
    useScenario(ref, async (s) => {
        const sel = (id: string) => `select[data-task="${id}"]`;
        await s.wait(1000);
        await s.select(sel('launch-post'), 'done');
        await s.wait(1600);
        await s.select(sel('demo-video'), 'doing');
        await s.wait(1400);
        await s.select(sel('date-picker'), 'done');
        await s.wait(1800);
        await s.select(sel('launch-post'), 'doing');
        await s.select(sel('demo-video'), 'todo');
        await s.select(sel('date-picker'), 'review');
        await s.wait(1400);
    });
    return (
        <div ref={ref}>
            <Demo />
        </div>
    );
}
