'use client';

import { useRef, type ReactElement } from 'react';
import { useScenario } from '../../../_shared/preview-scenario';
import Demo from './demo';

// Gallery card only: picks other rooms on the floor plan, then goes back to Loft and repeats.
export default function MeetingRoomsPreview(): ReactElement {
    const ref = useRef<HTMLDivElement>(null);
    useScenario(ref, async (s) => {
        await s.wait(1200);
        await s.select('select', 'juniper');
        await s.wait(1300);
        await s.select('select', 'booth1');
        await s.wait(1300);
        await s.select('select', 'loft');
        await s.wait(1000);
    });
    return (
        <div ref={ref}>
            <Demo />
        </div>
    );
}
