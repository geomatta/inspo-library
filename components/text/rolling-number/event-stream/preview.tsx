'use client';

import { useRef, type ReactElement } from 'react';
import { useScenario } from '../../../_shared/preview-scenario';
import Demo from './demo';

// Gallery card only: steps the event id forward three times, then back once, and repeats.
export default function EventStreamPreview(): ReactElement {
    const ref = useRef<HTMLDivElement>(null);
    useScenario(ref, async (s) => {
        await s.click('button[aria-label="Next event"]');
        await s.wait(900);
        await s.click('button[aria-label="Next event"]');
        await s.wait(900);
        await s.click('button[aria-label="Next event"]');
        await s.wait(1100);
        await s.click('button[aria-label="Previous event"]');
        await s.wait(1400);
    });
    return (
        <div ref={ref}>
            <Demo />
        </div>
    );
}
