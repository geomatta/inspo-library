'use client';

import { useRef, type ReactElement } from 'react';
import { useScenario } from '../../../_shared/preview-scenario';
import Demo from './demo';

// Gallery card only: clicks Go viral, then Reset audience, and repeats.
export default function AudiencePreview(): ReactElement {
    const ref = useRef<HTMLDivElement>(null);
    useScenario(ref, async (s) => {
        await s.click('button');
        await s.wait(2200);
        await s.click('button');
        await s.wait(1800);
    });
    return (
        <div ref={ref}>
            <Demo />
        </div>
    );
}
