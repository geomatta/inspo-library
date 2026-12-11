'use client';

import type { ReactElement } from 'react';
import { SelectCyclePreview } from '../_shared/select-cycle-preview';
import Demo from './demo';

// Gallery card only: picks marker, highlighter, then pen again; each pick redraws the stroke.
export default function SketchToolsPreview(): ReactElement {
    return (
        <SelectCyclePreview
            first={1200}
            picks={[
                ['marker', 1600],
                ['highlighter', 1600],
                ['pen', 1600],
            ]}
        >
            <Demo />
        </SelectCyclePreview>
    );
}
