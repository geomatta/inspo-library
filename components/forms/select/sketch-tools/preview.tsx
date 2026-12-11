'use client';

import { useRef, type ReactElement } from 'react';
import { useScenario } from '../../../_shared/preview-scenario';
import Demo from './demo';

// Gallery card only: picks marker, highlighter, then pen again; each pick redraws the stroke.
export default function SketchToolsPreview(): ReactElement {
    const ref = useRef<HTMLDivElement>(null);
    useScenario(ref, async (s) => {
        await s.wait(1200);
        await s.select('select', 'marker');
        await s.wait(1600);
        await s.select('select', 'highlighter');
        await s.wait(1600);
        await s.select('select', 'pen');
        await s.wait(1600);
    });
    return (
        <div ref={ref}>
            <Demo />
        </div>
    );
}
