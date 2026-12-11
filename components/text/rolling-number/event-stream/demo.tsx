'use client';

import type { ReactElement } from 'react';
import { EventStream } from './index';

// Test data: title, labels and the starting id (just above Number.MAX_SAFE_INTEGER).
export default function EventStreamDemo(): ReactElement {
    return (
        <div className="mx-auto w-full max-w-[26rem]">
            <EventStream
                title="Event stream"
                label="Event ID · BigInt"
                initialValue={9007199254740993n}
                previousLabel="← Previous"
                nextLabel="Next →"
                previousAriaLabel="Previous event"
                nextAriaLabel="Next event"
            />
        </div>
    );
}
