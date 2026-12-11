'use client';

import { useRef, type ReactElement } from 'react';
import { useScenario } from '../../../_shared/preview-scenario';
import Demo from './demo';

// Gallery card only: warms up three steps, then cools down three steps, and repeats.
export default function WeatherPreview(): ReactElement {
    const ref = useRef<HTMLDivElement>(null);
    useScenario(ref, async (s) => {
        for (let i = 0; i < 3; i++) {
            await s.click('button[aria-label="Warm up"]');
            await s.wait(800);
        }
        await s.wait(400);
        for (let i = 0; i < 3; i++) {
            await s.click('button[aria-label="Cool down"]');
            await s.wait(800);
        }
        await s.wait(600);
    });
    return (
        <div ref={ref}>
            <Demo />
        </div>
    );
}
