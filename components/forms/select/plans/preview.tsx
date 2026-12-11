'use client';

import type { ReactElement } from 'react';
import { SelectCyclePreview } from '../_shared/select-cycle-preview';
import Demo from './demo';

// Gallery card only: switches the currency so the tier prices change, then returns to EUR.
export default function PlansPreview(): ReactElement {
    return (
        <SelectCyclePreview
            first={1200}
            picks={[
                ['USD', 1300],
                ['JPY', 1300],
                ['INR', 1300],
                ['EUR', 1000],
            ]}
        >
            <Demo />
        </SelectCyclePreview>
    );
}
