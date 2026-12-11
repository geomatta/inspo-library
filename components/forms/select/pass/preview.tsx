'use client';

import type { ReactElement } from 'react';
import { SelectCyclePreview } from '../_shared/select-cycle-preview';
import Demo from './demo';

// Gallery card only: moves the seat to an exit-row seat, then an aisle seat, then back to 14C.
export default function PassPreview(): ReactElement {
    return (
        <SelectCyclePreview
            first={1200}
            picks={[
                ['12A', 1400],
                ['13B', 1300],
                ['14C', 1000],
            ]}
        >
            <Demo />
        </SelectCyclePreview>
    );
}
