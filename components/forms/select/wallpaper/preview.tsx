'use client';

import { useRef, type ReactElement } from 'react';
import { useScenario } from '../../../_shared/preview-scenario';
import Demo from './demo';

// Gallery card only: picks Tide, Dusk, then Ember again; the lock screen changes cover.
export default function WallpaperPreview(): ReactElement {
    const ref = useRef<HTMLDivElement>(null);
    useScenario(ref, async (s) => {
        await s.wait(1000);
        await s.select('select', 'tide');
        await s.wait(1500);
        await s.select('select', 'dusk');
        await s.wait(1500);
        await s.select('select', 'ember');
        await s.wait(1200);
    });
    return (
        <div ref={ref}>
            <Demo />
        </div>
    );
}
