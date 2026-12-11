'use client';

import type { ReactElement } from 'react';
import { SquishyNumber } from './index';

// Test data: one figure written from longest to shortest.
const FIGURES = ['1,248,392', '1,248K', '1.2M', '1M'];

export default function SquishyNumberDemo(): ReactElement {
    return (
        <div className="mx-auto flex min-h-[10rem] w-full max-w-[28rem] items-center justify-center rounded-panel border border-border bg-surface-raised p-6">
            <SquishyNumber forms={FIGURES} label="Width" />
        </div>
    );
}
