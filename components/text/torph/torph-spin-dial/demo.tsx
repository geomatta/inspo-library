'use client';

import type { ReactElement } from 'react';
import { SpinDial } from './index';

// Test data: the label and the spring the source demo passes to Torph.
const SPRING = { stiffness: 150, damping: 19, mass: 1.2 };

export default function SpinDialDemo(): ReactElement {
    return (
        <div className="mx-auto flex w-full max-w-[22rem] items-center justify-center rounded-panel border border-border bg-surface-raised py-10">
            <SpinDial label="Goal" ease={SPRING} />
        </div>
    );
}
