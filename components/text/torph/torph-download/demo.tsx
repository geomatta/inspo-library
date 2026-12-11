'use client';

import type { ReactElement } from 'react';
import { Download } from './index';

// Test data: the labels. The run timing uses the component defaults.
export default function DownloadDemo(): ReactElement {
    return (
        <div className="mx-auto flex w-full max-w-[22rem] justify-center rounded-panel border border-border bg-surface-raised p-8">
            <Download idleLabel="Download" doneLabel="Downloaded" progressLabel="Download progress" />
        </div>
    );
}
