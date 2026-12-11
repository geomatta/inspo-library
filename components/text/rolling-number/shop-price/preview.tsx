'use client';

import { useRef, type ReactElement } from 'react';
import { useScenario } from '../../../_shared/preview-scenario';
import Demo from './demo';

// Gallery card only: taps Buy three times so the revenue rolls up, then waits, and repeats.
export default function ShopPricePreview(): ReactElement {
    const ref = useRef<HTMLDivElement>(null);
    useScenario(ref, async (s) => {
        for (let i = 0; i < 3; i++) {
            await s.click('button');
            await s.wait(1000);
        }
        await s.wait(800);
    });
    return (
        <div ref={ref}>
            <Demo />
        </div>
    );
}
