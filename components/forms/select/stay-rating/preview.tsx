'use client';

import type { ReactElement } from 'react';
import { SelectCyclePreview } from '../_shared/select-cycle-preview';
import Demo from './demo';

// Gallery card only: rates 5 stars, then 3, then clears the rating; bars and count update.
export default function StayRatingPreview(): ReactElement {
    return (
        <SelectCyclePreview
            first={1000}
            picks={[
                ['5', 1600],
                ['3', 1600],
                ['0', 1200],
            ]}
        >
            <Demo />
        </SelectCyclePreview>
    );
}
