'use client';

import { useRef, type ReactElement } from 'react';
import { useScenario } from '../../_shared/preview-scenario';
import Demo from './demo';

// Gallery card only: jumps through a few lesson steps from the rail, then returns to step 1.
export default function StepLessonPreview(): ReactElement {
    const ref = useRef<HTMLDivElement>(null);
    useScenario(ref, async (s) => {
        for (const n of [2, 3, 5, 6, 1]) {
            await s.click(`[aria-label="Lesson steps"] button[aria-label^="Step ${n}:"]`);
            await s.wait(1300);
        }
    });
    return (
        <div ref={ref}>
            <Demo preview />
        </div>
    );
}
