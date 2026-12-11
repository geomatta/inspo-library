'use client';

import { useRef, type ReactElement } from 'react';
import { useScenario } from '../../../_shared/preview-scenario';
import Demo from './demo';

// Gallery card only: pulls the chip right so the number counts up, then pulls left to bring it back down.
export default function PullToCountPreview(): ReactElement {
    const ref = useRef<HTMLDivElement>(null);
    useScenario(ref, async (s) => {
        await s.drag('[data-part="chip"]', { dx: 80, ms: 1800 });
        await s.wait(1200);
        await s.drag('[data-part="chip"]', { dx: -80, ms: 1800 });
        await s.wait(1200);
    });
    return (
        <div ref={ref}>
            <Demo />
        </div>
    );
}
