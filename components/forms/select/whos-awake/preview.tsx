'use client';

import type { ReactElement } from 'react';
import { SelectCyclePreview } from '../_shared/select-cycle-preview';
import Demo from './demo';

// Gallery card only: picks Tokyo, Nairobi, then Lisbon again; the clock and awake line follow.
export default function WhosAwakePreview(): ReactElement {
    return (
        <SelectCyclePreview
            first={1000}
            picks={[
                ['Asia/Tokyo', 1700],
                ['Africa/Nairobi', 1700],
                ['Europe/Lisbon', 1400],
            ]}
        >
            <Demo />
        </SelectCyclePreview>
    );
}
