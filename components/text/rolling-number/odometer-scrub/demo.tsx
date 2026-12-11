'use client';

import type { ReactElement } from 'react';
import { OdometerScrub } from './index';

// Test data: every label and number below. The component takes them as props.
export default function OdometerScrubDemo(): ReactElement {
    return (
        <div className="mx-auto flex min-h-[13rem] w-full max-w-[34rem] flex-col rounded-panel border border-border bg-surface-raised p-5">
            <OdometerScrub
                className="flex-1"
                heading="Scrub"
                metricLabel="Odometer · continuous input"
                hint="Drag freely; every input retargets the wheels from their current speed."
                inputLabel="Distance"
                min={0}
                max={120000}
                step={1}
                defaultValue={48210}
                format={{ style: 'unit', unit: 'kilometer', unitDisplay: 'short', maximumFractionDigits: 0 }}
                locales="en-US"
            />
        </div>
    );
}
