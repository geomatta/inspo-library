'use client';

import type { ReactElement } from 'react';
import { Earned } from './index';

// Test data: the deposit, the rate and the caption.
const DEPOSIT = 1204.42172398;
const APY = 0.0418;
const CAPTION = '4.18% APY · accruing every second';

export default function EarnedDemo(): ReactElement {
    return (
        <div className="mx-auto flex min-h-[10rem] w-full max-w-[24rem] items-center justify-center rounded-panel border border-border bg-surface-raised p-6">
            <Earned deposit={DEPOSIT} apy={APY} caption={CAPTION} />
        </div>
    );
}
