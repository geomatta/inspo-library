'use client';

import type { ReactElement } from 'react';
import { SplitBar } from './index';

// Test data: budget, the shares the idle loop visits, and the label.
const BUDGET = 1000;
const SPLITS = [0.64, 0.28, 0.5, 0.83];

export default function SplitBarDemo(): ReactElement {
    return (
        <div className="mx-auto flex min-h-[10rem] w-full max-w-[28rem] items-center justify-center rounded-panel border border-border bg-surface-raised p-6">
            <div className="w-full max-w-[22rem]">
                <SplitBar budget={BUDGET} splits={SPLITS} label="Split" />
            </div>
        </div>
    );
}
