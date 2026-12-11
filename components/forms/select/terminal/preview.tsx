'use client';

import type { ReactElement } from 'react';
import { SelectCyclePreview } from '../_shared/select-cycle-preview';
import Demo from './demo';

// Gallery card only: picks staging, then production, then preview; the deploy log replays each time.
export default function TerminalPreview(): ReactElement {
    return (
        <SelectCyclePreview
            first={1000}
            picks={[
                ['staging', 2800],
                ['production', 2800],
                ['preview', 2000],
            ]}
        >
            <Demo />
        </SelectCyclePreview>
    );
}
