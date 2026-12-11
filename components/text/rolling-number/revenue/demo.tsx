'use client';

import { useState, type ReactElement } from 'react';
import { Revenue } from './index';

// Test data: the starting amount, the step and the labels.
export default function RevenueDemo(): ReactElement {
    const [state, setState] = useState({ value: 8240, animated: true });

    return (
        <div className="mx-auto flex w-full max-w-[20rem] flex-col items-start gap-3 text-foreground">
            <Revenue heading="Revenue" value={state.value} animated={state.animated} />
            <button
                type="button"
                // event.detail is 0 for keyboard activation, so keys skip the animation (as in the source).
                onClick={(event) => setState((current) => ({ value: current.value + 125, animated: event.detail > 0 }))}
                className="inline-flex min-h-11 items-center justify-center rounded-control bg-surface-sunken px-4 text-xs font-medium text-foreground transition-colors hover:bg-border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none"
            >
                Add a $125 sale
            </button>
        </div>
    );
}
