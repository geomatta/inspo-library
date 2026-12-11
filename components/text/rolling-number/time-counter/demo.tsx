'use client';

import type { ReactElement } from 'react';
import { TimeCounter } from './index';

// Test data: the label text. The component only needs a label.
export default function TimeCounterDemo(): ReactElement {
    return (
        <div className="mx-auto w-full max-w-[48rem] rounded-panel border border-border bg-surface-raised px-4 py-6 text-foreground">
            <TimeCounter label="Time on this page:" />
        </div>
    );
}
