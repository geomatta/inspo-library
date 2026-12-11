'use client';

import type { ReactElement } from 'react';
import { SelectCyclePreview } from '../_shared/select-cycle-preview';
import Demo from './demo';

// Gallery card only: switches the delivery option so the total and arrival note change, then restores it.
export default function OrderSummaryPreview(): ReactElement {
    return (
        <SelectCyclePreview
            first={1200}
            picks={[
                ['12', 1400],
                ['0', 1400],
                ['3.5', 1000],
            ]}
        >
            <Demo />
        </SelectCyclePreview>
    );
}
