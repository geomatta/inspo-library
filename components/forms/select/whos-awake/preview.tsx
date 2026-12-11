'use client';

import { useRef, type ReactElement } from 'react';
import { useScenario } from '../../../_shared/preview-scenario';
import Demo from './demo';

// Gallery card only: picks Tokyo, Nairobi, then Lisbon again; the clock and awake line follow.
export default function WhosAwakePreview(): ReactElement {
    const ref = useRef<HTMLDivElement>(null);
    useScenario(ref, async (s) => {
        await s.wait(1000);
        await s.select('select', 'Asia/Tokyo');
        await s.wait(1700);
        await s.select('select', 'Africa/Nairobi');
        await s.wait(1700);
        await s.select('select', 'Europe/Lisbon');
        await s.wait(1400);
    });
    return (
        <div ref={ref}>
            <Demo />
        </div>
    );
}
