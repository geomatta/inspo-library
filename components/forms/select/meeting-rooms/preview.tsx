'use client';

import type { ReactElement } from 'react';
import { SelectCyclePreview } from '../_shared/select-cycle-preview';
import Demo from './demo';

// Gallery card only: picks other rooms on the floor plan, then goes back to Loft and repeats.
export default function MeetingRoomsPreview(): ReactElement {
    return (
        <SelectCyclePreview
            first={1200}
            picks={[
                ['juniper', 1300],
                ['booth1', 1300],
                ['loft', 1000],
            ]}
        >
            <Demo />
        </SelectCyclePreview>
    );
}
