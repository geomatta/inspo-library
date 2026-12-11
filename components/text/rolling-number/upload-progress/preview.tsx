'use client';

import { useRef, type ReactElement } from 'react';
import { useScenario } from '../../../_shared/preview-scenario';
import Demo from './demo';

// Gallery card only: restarts the upload, then sends five chunks one by one, and repeats.
export default function UploadProgressPreview(): ReactElement {
    const ref = useRef<HTMLDivElement>(null);
    useScenario(ref, async (s) => {
        await s.click('button[aria-label="Restart upload"]');
        await s.wait(1000);
        for (let i = 0; i < 5; i++) {
            await s.click('button:not([aria-label])');
            await s.wait(900);
        }
        await s.wait(600);
    });
    return (
        <div ref={ref}>
            <Demo />
        </div>
    );
}
