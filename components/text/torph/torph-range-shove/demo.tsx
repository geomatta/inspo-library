'use client';

import type { ReactElement } from 'react';
import { RangeShove } from './index';

// Test data: the start range and the input names.
export default function RangeShoveDemo(): ReactElement {
    return (
        <div className="mx-auto flex w-full max-w-[26rem] items-center justify-center rounded-panel border border-border bg-surface-raised py-8">
            <RangeShove initial={{ lo: 32, hi: 68 }} minLabel="Minimum price" maxLabel="Maximum price" />
        </div>
    );
}
