'use client';

import type { ReactElement } from 'react';
import { Ticker } from './index';

// Test data: the baseline, the start change and the captions.
export default function TickerDemo(): ReactElement {
    return (
        <div className="mx-auto w-full max-w-[22rem] rounded-panel border border-border bg-surface-raised">
            <Ticker
                label="Live traffic"
                baseline={7240}
                initialChange={12.4}
                valueLabel="Requests / min"
                changeLabel="vs. last week"
            />
        </div>
    );
}
