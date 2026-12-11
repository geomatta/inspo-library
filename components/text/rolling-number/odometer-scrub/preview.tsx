'use client';

import { useRef, type ReactElement } from 'react';
import { useScenario } from '../../../_shared/preview-scenario';
import Demo from './demo';

// Gallery card only: scrubs the distance slider up fast, then back down, and repeats.
export default function OdometerScrubPreview(): ReactElement {
    const ref = useRef<HTMLDivElement>(null);
    useScenario(ref, async (s) => {
        const slider = await s.find<HTMLInputElement>('input[type="range"]');
        const max = Number(slider.max);
        const scrub = async (from: number, to: number): Promise<void> => {
            const steps = 24;
            const press = s.drag(slider, { dx: 0, ms: steps * 50 });
            for (let i = 1; i <= steps; i++) {
                await s.set(slider, String(Math.round(from + ((to - from) * i) / steps)));
                await s.wait(50);
            }
            await press;
        };
        const start = Number(slider.value);
        await scrub(start, Math.round(max * 0.85));
        await s.wait(1200);
        await scrub(Math.round(max * 0.85), Math.round(max * 0.1));
        await s.wait(1200);
        await scrub(Math.round(max * 0.1), start);
        await s.wait(1000);
    });
    return (
        <div ref={ref}>
            <Demo />
        </div>
    );
}
