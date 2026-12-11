'use client';

import { useRef, type ReactElement } from 'react';
import { useScenario } from '../../../_shared/preview-scenario';
import Demo from './demo';

// Gallery card only: rates 5 stars, then 3, then clears the rating; bars and count update.
export default function StayRatingPreview(): ReactElement {
    const ref = useRef<HTMLDivElement>(null);
    useScenario(ref, async (s) => {
        await s.wait(1000);
        await s.select('select', '5');
        await s.wait(1600);
        await s.select('select', '3');
        await s.wait(1600);
        await s.select('select', '0');
        await s.wait(1200);
    });
    return (
        <div ref={ref}>
            <Demo />
        </div>
    );
}
