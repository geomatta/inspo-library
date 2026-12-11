'use client';

import type { ReactElement } from 'react';
import { SlotAuth } from './index';

// Test data: heading, the three codes and the ring label.
const CODES = ['482913', '075264', '731058'];

export default function SlotAuthDemo(): ReactElement {
    return (
        <div className="mx-auto w-full max-w-[32rem] rounded-panel border border-border bg-surface p-4">
            <SlotAuth title="Your sign-in code" codes={CODES} timeoutLabel="Code expires soon" />
        </div>
    );
}
