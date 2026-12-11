'use client';

import type { ReactElement } from 'react';
import { SqueezeToAbbreviate } from './index';

// Test data: one phrase written from longest to shortest.
const PHRASES = ['3 hours 24 minutes ago', '3 hr 24 min ago', '3h 24m ago', '3h ago', 'now'];

export default function SqueezeToAbbreviateDemo(): ReactElement {
    return (
        <div className="mx-auto flex min-h-[10rem] w-full max-w-[28rem] items-center justify-center rounded-panel border border-border bg-surface-raised p-6">
            <SqueezeToAbbreviate forms={PHRASES} label="Column width" />
        </div>
    );
}
