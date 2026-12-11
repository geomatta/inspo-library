'use client';

import type { ReactElement } from 'react';
import { Streaming } from './index';

// Test data: the passage, as the source shows it.
const STREAM =
    'The capital of Australia is Canberra, which sits in the Australian Capital Territory between Sydney and Melbourne. It was chosen in 1908 as a compromise between the two rival cities, and Walter Burley Griffin and Marion Mahony Griffin won the competition to design it. Their plan set the city around a lake and a grid of axes and circles, and today it holds Parliament House, the High Court, and the National Gallery.';

export default function StreamingDemo(): ReactElement {
    return (
        <div className="mx-auto flex w-full max-w-[18rem] justify-center rounded-panel border border-border bg-surface-raised p-6">
            <Streaming text={STREAM} pauseLabel="Pause" playLabel="Play" />
        </div>
    );
}
