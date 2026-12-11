'use client';

import type { ReactElement } from 'react';
import { Dimensions } from './index';

// Test data: the four sizes (U+00D7 multiplication sign) and the control names.
const DIMENSIONS = ['320 \u00D7 240', '640 \u00D7 480', '1280 \u00D7 720', '1920 \u00D7 1080'];

export default function DimensionsDemo(): ReactElement {
    return (
        <div className="mx-auto w-full max-w-[18rem]">
            <Dimensions values={DIMENSIONS} pauseLabel="Pause" playLabel="Play" />
        </div>
    );
}
