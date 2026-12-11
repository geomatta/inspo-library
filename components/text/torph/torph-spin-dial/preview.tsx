'use client';

import { useRef, type ReactElement } from 'react';
import { useScenario } from '../../../_shared/preview-scenario';
import Demo from './demo';

// Gallery card only: turns the dial up with the keyboard, then back down, so the value morphs.
export default function SpinDialPreview(): ReactElement {
    const ref = useRef<HTMLDivElement>(null);
    useScenario(ref, async (s) => {
        const dial = '[data-part="dial"]';
        for (const k of ['PageUp', 'PageUp', 'PageUp', 'ArrowRight', 'ArrowRight']) {
            await s.key(dial, k);
            await s.wait(700);
        }
        await s.wait(500);
        for (const k of ['PageDown', 'PageDown', 'PageDown', 'ArrowLeft', 'ArrowLeft']) {
            await s.key(dial, k);
            await s.wait(500);
        }
        await s.wait(800);
    });
    return (
        <div ref={ref}>
            <Demo />
        </div>
    );
}
