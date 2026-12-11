'use client';

import type { ReactElement } from 'react';
import { HoldToConfirm, type HoldStep } from './index';

// Test data: the labels per progress step and the demo auto hold interval.
const STEPS: readonly HoldStep[] = [
    { at: 0, label: 'Hold to Delete' },
    { at: 0.12, label: 'Holding to Delete' },
    { at: 0.62, label: 'Deleting' },
    { at: 1, label: 'Deleted' },
];

export default function HoldToConfirmDemo(): ReactElement {
    return (
        <div className="flex min-h-40 w-full items-center justify-center rounded-panel border border-border bg-surface-raised p-6">
            <HoldToConfirm steps={STEPS} autoHoldEvery={4600} />
        </div>
    );
}
