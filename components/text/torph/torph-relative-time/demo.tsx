'use client';

import type { ReactElement } from 'react';
import { RelativeTime } from './index';

// Test data: the label and the times. Most of the text stays, only the figure and the plural change.
const AGO = ['just now', '1 min ago', '2 mins ago', '3 mins ago', '10 mins ago', '1 hour ago'];

export default function RelativeTimeDemo(): ReactElement {
    return (
        <div className="flex min-h-40 w-full items-center justify-center rounded-panel border border-border bg-surface-raised p-6">
            <RelativeTime label="Edited" items={AGO} />
        </div>
    );
}
