'use client';

import type { ReactElement } from 'react';
import { Action } from './index';

// Test data: the two labels and the control names.
const LABELS: [string, string] = ['Processing Transaction', 'Transaction Safe'];

export default function ActionDemo(): ReactElement {
    return (
        <div className="mx-auto flex w-full max-w-[24rem] justify-center rounded-panel border border-border bg-surface p-6">
            <Action labels={LABELS} pauseLabel="Pause" playLabel="Play" />
        </div>
    );
}
