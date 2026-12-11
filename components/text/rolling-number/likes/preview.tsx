'use client';

import { useRef, type ReactElement } from 'react';
import { useScenario } from '../../../_shared/preview-scenario';
import Demo from './demo';

// Gallery card only: taps the like button, then holds it for a SUPER LIKE, and repeats.
export default function LikesPreview(): ReactElement {
    const ref = useRef<HTMLDivElement>(null);
    useScenario(ref, async (s) => {
        await s.click('button');
        await s.wait(900);
        await s.click('button');
        await s.wait(900);
        await s.hold('button', 1800);
        await s.wait(1800);
    });
    return (
        <div ref={ref}>
            <Demo />
        </div>
    );
}
