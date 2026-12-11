'use client';

import { useRef, type ReactElement } from 'react';
import { useScenario } from '../../../_shared/preview-scenario';
import Demo from './demo';

// Gallery card only: slides the low thumb into the high one (the bubbles shove apart), then restores both.
export default function RangeShovePreview(): ReactElement {
    const ref = useRef<HTMLDivElement>(null);
    useScenario(ref, async (s) => {
        const slide = async (edge: 'lo' | 'hi', from: number, to: number): Promise<void> => {
            const step = from < to ? 1 : -1;
            for (let v = from; v !== to + step; v += step) {
                await s.set(`input[data-edge="${edge}"]`, String(v));
                await s.wait(30);
            }
        };
        await slide('lo', 32, 62);
        await s.wait(900);
        await slide('hi', 68, 92);
        await s.wait(900);
        await slide('hi', 92, 68);
        await s.wait(500);
        await slide('lo', 60, 32);
        await s.wait(1000);
    });
    return (
        <div ref={ref}>
            <Demo />
        </div>
    );
}
