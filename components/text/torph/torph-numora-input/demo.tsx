'use client';

import type { ReactElement } from 'react';
import { NumoraField } from './index';

// Test data: the label and the amount that types itself until you take over.
export default function NumoraFieldDemo(): ReactElement {
    return (
        <div className="mx-auto w-full max-w-[18rem] rounded-panel border border-border bg-surface-raised px-8 py-6">
            <NumoraField label="Amount" script="1234567.89" />
        </div>
    );
}
