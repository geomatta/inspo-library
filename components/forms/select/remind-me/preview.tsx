'use client';

import type { ReactElement } from 'react';
import { SelectCyclePreview } from '../_shared/select-cycle-preview';
import Demo from './demo';

// Gallery card only: changes the reminder delay so the clock time updates, then returns to 15 minutes.
export default function RemindMePreview(): ReactElement {
    return (
        <SelectCyclePreview
            first={1200}
            picks={[
                ['60', 1300],
                ['240', 1300],
                ['15', 1000],
            ]}
        >
            <Demo />
        </SelectCyclePreview>
    );
}
