'use client';

import type { ReactElement } from 'react';
import { PullToCount } from './index';

// Test data: the accessible name. The range uses the component defaults.
export default function PullToCountDemo(): ReactElement {
    return (
        <div className="mx-auto flex w-full max-w-[24rem] justify-center rounded-panel border border-border bg-surface-raised px-8 py-6">
            <PullToCount label="Quantity" />
        </div>
    );
}
