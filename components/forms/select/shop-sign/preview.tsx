'use client';

import { useRef, type ReactElement } from 'react';
import { useScenario } from '../../../_shared/preview-scenario';
import Demo from './demo';

// Gallery card only: retypes the sign text, cycles through lettering styles, then restores the start.
export default function ShopSignPreview(): ReactElement {
    const ref = useRef<HTMLDivElement>(null);
    useScenario(ref, async (s) => {
        await s.wait(1000);
        await s.set('[data-part="line"] input', 'Open late on Fridays');
        await s.wait(1200);
        await s.select('select', 'unbounded');
        await s.wait(1200);
        await s.select('select', 'caveat');
        await s.wait(1200);
        await s.set('[data-part="line"] input', 'Fresh bread from seven');
        await s.select('select', 'fraunces');
        await s.wait(900);
    });
    return (
        <div ref={ref}>
            <Demo />
        </div>
    );
}
