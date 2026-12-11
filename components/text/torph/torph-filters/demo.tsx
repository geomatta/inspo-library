'use client';

import { type ReactElement } from 'react';
import { Filters } from './index';

import { useCycle } from '../../_shared/use-cycle';

// Test data: the four filter labels and the timing. Not part of the component.
const LABELS = ['All Markets', 'Markets (1)', 'Markets (2)', 'Markets (3)'];
const INTERVAL = 1500;

export default function FiltersDemo(): ReactElement {
    const index = useCycle(LABELS.length, INTERVAL);

    return (
        <div className="mx-auto flex min-h-[10rem] w-full max-w-[24rem] items-center justify-center rounded-panel border border-border bg-surface-raised p-6">
            <Filters label={LABELS[index]!} />
        </div>
    );
}
