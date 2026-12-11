'use client';

import type { ReactElement } from 'react';
import { BubbleSlider } from './index';

// Test data: the brightness presets the demo cycles through, and the label.
const BRIGHTNESS = [72, 18, 94, 41, 63];

export default function BubbleSliderDemo(): ReactElement {
    return (
        <div className="mx-auto flex w-full max-w-[26rem] items-center justify-center rounded-panel border border-border bg-surface-raised py-8">
            <BubbleSlider values={BRIGHTNESS} label="Brightness" />
        </div>
    );
}
