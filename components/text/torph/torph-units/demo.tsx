'use client';

import type { ReactElement } from 'react';
import { Units } from './index';

// Test data: the two value lists and the control names.
const GLUED = ['819K', '990K', '9.9M', '19.4M'];
const SPACED = ['910 KB', '1.2 MB', '12 MB', '1.25 GB'];

export default function UnitsDemo(): ReactElement {
    return (
        <div className="mx-auto w-full max-w-[24rem]">
            <Units glued={GLUED} spaced={SPACED} pauseLabel="Pause" playLabel="Play" />
        </div>
    );
}
