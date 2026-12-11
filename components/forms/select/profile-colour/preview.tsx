'use client';

import { useRef, type ReactElement } from 'react';
import { useScenario } from '../../../_shared/preview-scenario';
import Demo from './demo';

// Gallery card only: rolls the dice button, picks colours, then returns to the starting hue.
export default function ProfileColourPreview(): ReactElement {
    const ref = useRef<HTMLDivElement>(null);
    useScenario(ref, async (s) => {
        await s.wait(1200);
        await s.select('select', '30');
        await s.wait(1200);
        await s.click('[data-part="roll"]');
        await s.wait(1400);
        await s.select('select', '240');
        await s.wait(1300);
        await s.select('select', '180');
        await s.wait(1000);
    });
    return (
        <div ref={ref}>
            <Demo />
        </div>
    );
}
