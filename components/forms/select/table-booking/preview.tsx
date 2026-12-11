'use client';

import type { ReactElement } from 'react';
import { SelectCyclePreview } from '../_shared/select-cycle-preview';
import Demo from './demo';

// Gallery card only: picks the day tile 4, then 6, then back to tomorrow.
export default function TableBookingPreview(): ReactElement {
    return (
        <SelectCyclePreview
            first={1000}
            picks={[
                ['4', 1500],
                ['6', 1500],
                ['1', 1200],
            ]}
        >
            <Demo />
        </SelectCyclePreview>
    );
}
