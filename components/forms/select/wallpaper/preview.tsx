'use client';

import type { ReactElement } from 'react';
import { SelectCyclePreview } from '../_shared/select-cycle-preview';
import Demo from './demo';

// Gallery card only: picks Tide, Dusk, then Ember again; the lock screen changes cover.
export default function WallpaperPreview(): ReactElement {
    return (
        <SelectCyclePreview
            first={1000}
            picks={[
                ['tide', 1500],
                ['dusk', 1500],
                ['ember', 1200],
            ]}
        >
            <Demo />
        </SelectCyclePreview>
    );
}
