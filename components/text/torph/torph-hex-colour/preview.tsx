'use client';

import { useRef, type ReactElement } from 'react';
import { useScenario } from '../../../_shared/preview-scenario';
import Demo from './demo';

// Gallery card only: picks a few swatches in turn so the hex code morphs, then returns to the first.
export default function HexColourPreview(): ReactElement {
    const ref = useRef<HTMLDivElement>(null);
    useScenario(ref, async (s) => {
        for (const n of [5, 9, 3, 1]) {
            await s.click(`[role="group"] button:nth-child(${n})`);
            await s.wait(1200);
        }
    });
    return (
        <div ref={ref}>
            <Demo />
        </div>
    );
}
