'use client';

import type { ReactElement } from 'react';
import { Resize } from './index';

// Test data: the sentence and the handle name.
const BODY = 'Drag the handle to rewrap this sentence.';

export default function ResizeDemo(): ReactElement {
    return (
        <div className="mx-auto flex min-h-[10rem] w-full max-w-[28rem] items-center justify-center rounded-panel border border-border bg-surface-raised px-9 py-6">
            <Resize text={BODY} label="Frame width" />
        </div>
    );
}
