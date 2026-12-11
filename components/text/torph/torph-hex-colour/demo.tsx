'use client';

import type { ReactElement } from 'react';
import { HexColour } from './index';

// Test data: twelve hues at fixed saturation and lightness, so only the hue changes.
const channel = (n: number, hue: number): string => {
    const k = (n + hue / 30) % 12;
    const c = 0.5 - 0.35 * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    return Math.round(c * 255)
        .toString(16)
        .toUpperCase()
        .padStart(2, '0');
};

const hex = (hue: number): string => `#${channel(0, hue)}${channel(8, hue)}${channel(4, hue)}`;

const COLOURS = Array.from({ length: 12 }, (_, i) => hex(i * 30));

export default function HexColourDemo(): ReactElement {
    return (
        <div className="mx-auto flex w-full max-w-[18rem] justify-center rounded-panel border border-border bg-surface-raised p-6">
            <HexColour colours={COLOURS} groupLabel="Hue" />
        </div>
    );
}
