'use client';

import type { ReactElement } from 'react';
import { ResultsSummary, type ResultsSummaryItem } from './index';

// Test data: the four states and the sentence.
const ITEMS: readonly ResultsSummaryItem[] = [
    { shown: 24, total: 1208 },
    { shown: 24, total: 986 },
    { shown: 12, total: 986 },
    { shown: 12, total: 47 },
];

const format = ({ shown, total }: ResultsSummaryItem): string =>
    `Showing ${shown} of ${total.toLocaleString('en')} results`;

export default function ResultsSummaryDemo(): ReactElement {
    return (
        <div className="mx-auto flex min-h-[9rem] w-full max-w-[22rem] items-center justify-center rounded-panel border border-border bg-surface-raised p-5">
            <ResultsSummary items={ITEMS} format={format} />
        </div>
    );
}
