'use client';

import type { ReactElement } from 'react';
import { Copy } from './index';

// Test data: the two labels and the text that would be copied.
export default function CopyDemo(): ReactElement {
    return (
        <div className="mx-auto flex w-full max-w-[18rem] justify-center rounded-panel border border-border bg-surface-raised p-6">
            <Copy copyLabel="Copy" copiedLabel="Copied" textToCopy="pnpm add torph" />
        </div>
    );
}
