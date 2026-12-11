'use client';

import type { ReactElement } from 'react';
import { NumberTyping, type NumberStep } from './index';

// Test data: the script of typed and deleted characters, with caret and wait times.
const STEPS: NumberStep[] = [
    // Type $20
    { value: '$', cursor: 1, delay: 0 },
    { value: '$2', cursor: 2, delay: 150 },
    { value: '$20', cursor: 3, delay: 1200 },
    { value: '$20', cursor: 3, delay: 1800 },

    // Move the caret before 2, then insert 4: $420
    { value: '$20', cursor: 1, delay: 200 },
    { value: '$420', cursor: 2, delay: 400 },
    { value: '$4,020', cursor: 4, delay: 1800 },

    // Move the caret between 4 and 2, then insert a dot
    { value: '$420', cursor: 2, delay: 400 },
    { value: '$4.20', cursor: 3, delay: 400 },
    { value: '$4.20', cursor: 3, delay: 1800 },

    { value: '$4.20', cursor: 5, delay: 1800 },
    { value: '$4.2', cursor: 4, delay: 200 },
    { value: '$4', cursor: 2, delay: 200 },
    { value: '$', cursor: 1, delay: 200 },
];

export default function NumberTypingDemo(): ReactElement {
    return (
        <div className="mx-auto w-full max-w-[26rem] rounded-panel border border-border bg-surface-raised">
            <NumberTyping steps={STEPS} label="Amount" />
        </div>
    );
}
