'use client';

import type { ReactElement } from 'react';
import { Invoice } from './index';

// Test data: every name, number and label below. The component takes them as props.
export default function InvoiceDemo(): ReactElement {
    return (
        <div className="mx-auto w-full max-w-[22rem] rounded-panel border border-border bg-surface-raised p-5">
            <Invoice
                heading="Invoice"
                title="INV–0042"
                description="Design services"
                totalLabel="Total"
                amount={1987.65}
                currencies={['USD', 'EUR', 'JPY', 'GBP']}
                switchLabel="Invoice currency"
                locales="en-US"
            />
        </div>
    );
}
