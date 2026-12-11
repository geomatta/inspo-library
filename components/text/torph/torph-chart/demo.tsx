'use client';

import type { ReactElement } from 'react';
import { Chart, type ChartItem } from './index';

// Test data: twelve months of revenue. Climbs and dips, so the roll has work at every place value.
const DATA: readonly ChartItem[] = [
    { label: 'January', value: 4120 },
    { label: 'February', value: 3840 },
    { label: 'March', value: 5230 },
    { label: 'April', value: 4780 },
    { label: 'May', value: 6150 },
    { label: 'June', value: 5890 },
    { label: 'July', value: 7240 },
    { label: 'August', value: 6870 },
    { label: 'September', value: 7590 },
    { label: 'October', value: 8120 },
    { label: 'November', value: 7430 },
    { label: 'December', value: 9210 },
];

const formatValue = (item: ChartItem): string => `$${item.value.toLocaleString('en')}`;
const formatCaption = (item: ChartItem): string => `${item.label} revenue`;

export default function ChartDemo(): ReactElement {
    return (
        <div className="mx-auto flex min-h-[11rem] w-full max-w-[22rem] rounded-panel border border-border bg-surface-raised">
            <Chart
                data={DATA}
                formatValue={formatValue}
                formatCaption={formatCaption}
                sliderLabel="Month"
            />
        </div>
    );
}
