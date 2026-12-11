'use client';

import type { ReactElement } from 'react';
import { Rewrite, type RewriteMessage } from './index';

// Test data: the three tones and their messages.
const MESSAGES: readonly RewriteMessage[] = [
    { tone: 'Direct', body: 'Running late, be there soon.' },
    { tone: 'Friendly', body: "Running a bit behind, I'll be there soon." },
    { tone: 'Professional', body: "I'm running a little behind, should be there soon." },
];

export default function RewriteDemo(): ReactElement {
    return (
        <div className="mx-auto w-full max-w-[22rem] rounded-panel border border-border bg-surface-raised p-5">
            <Rewrite messages={MESSAGES} />
        </div>
    );
}
