'use client';

import type { ReactElement } from 'react';
import { ReorderList } from './index';

// Test data: the track names.
const TRACKS = ['Ambient loops', 'Field recordings', 'Tape hiss'];

export default function ReorderListDemo(): ReactElement {
    return (
        <div className="mx-auto flex w-full max-w-[22rem] justify-center rounded-panel border border-border bg-surface-raised px-8 py-4">
            <ReorderList items={TRACKS} />
        </div>
    );
}
