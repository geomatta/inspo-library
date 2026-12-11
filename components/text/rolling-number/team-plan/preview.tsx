'use client';

import { useRef, type ReactElement } from 'react';
import { useScenario } from '../../../_shared/preview-scenario';
import Demo from './demo';

// Gallery card only: drags the seats slider up (price and avatars follow), then back down, and repeats.
export default function TeamPlanPreview(): ReactElement {
    const ref = useRef<HTMLDivElement>(null);
    useScenario(ref, async (s) => {
        const slider = await s.find<HTMLInputElement>('input[type="range"]');
        const min = Number(slider.min);
        const max = Number(slider.max);
        const scrub = async (from: number, to: number): Promise<void> => {
            const steps = 14;
            const press = s.drag(slider, { dx: 0, ms: steps * 80 });
            for (let i = 1; i <= steps; i++) {
                await s.set(slider, String(Math.round(from + ((to - from) * i) / steps)));
                await s.wait(80);
            }
            await press;
        };
        const high = Math.round(min + (max - min) * 0.8);
        const low = Math.round(min + (max - min) * 0.15);
        await scrub(Number(slider.value), high);
        await s.wait(1200);
        await scrub(high, low);
        await s.wait(1200);
    });
    return (
        <div ref={ref}>
            <Demo />
        </div>
    );
}
