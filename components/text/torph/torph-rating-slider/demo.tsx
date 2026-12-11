'use client';

import type { ReactElement } from 'react';
import { RatingSlider, type Rating } from './index';

// Test data: one word family so each step has letters to hand over (Al, Al, Aig, Anig),
// and the tones. The tones are darker than the source so they pass contrast on a light surface.
const RATINGS: Rating[] = [
    { word: 'Abysmal', tone: '#b42318' },
    { word: 'Awful', tone: '#b54708' },
    { word: 'Alright', tone: '#8a5a00' },
    { word: 'Amazing', tone: '#1d4ed8' },
    { word: 'Astonishing', tone: '#1f7a4d' },
];

export default function RatingSliderDemo(): ReactElement {
    return (
        <div className="mx-auto flex w-full max-w-[24rem] justify-center rounded-panel border border-border bg-surface-raised px-8 py-8">
            <RatingSlider ratings={RATINGS} label="Rating" initialIndex={2} />
        </div>
    );
}
