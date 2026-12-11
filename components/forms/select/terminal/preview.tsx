'use client';

import { useRef, type ReactElement } from 'react';
import { useScenario } from '../../../_shared/preview-scenario';
import Demo from './demo';

// Gallery card only: picks staging, then production, then preview; the deploy log replays each time.
export default function TerminalPreview(): ReactElement {
    const ref = useRef<HTMLDivElement>(null);
    useScenario(ref, async (s) => {
        await s.wait(1000);
        await s.select('select', 'staging');
        await s.wait(2800);
        await s.select('select', 'production');
        await s.wait(2800);
        await s.select('select', 'preview');
        await s.wait(2000);
    });
    return (
        <div ref={ref}>
            <Demo />
        </div>
    );
}
