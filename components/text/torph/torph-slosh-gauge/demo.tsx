'use client';

import type { ReactElement } from 'react';
import { SloshGauge } from './index';

// Test data: the levels the gauge fills to and the slider name.
const LEVELS = [0.72, 0.52, 0.95, 0.46];

export default function SloshGaugeDemo(): ReactElement {
    return (
        <div className="mx-auto w-full max-w-[26rem] rounded-panel border border-border bg-surface p-4">
            <SloshGauge label="Fill" levels={LEVELS} />
        </div>
    );
}
