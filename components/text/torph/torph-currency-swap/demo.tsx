'use client';

import type { ReactElement } from 'react';
import { CurrencySwap } from './index';

// Test data: the four prices and the control names.
const CURRENCIES = ['$99.00', '\u20AC99.00', '\u00A399.00', '\u00A599.00'];

export default function CurrencySwapDemo(): ReactElement {
    return (
        <div className="mx-auto w-full max-w-[18rem]">
            <CurrencySwap values={CURRENCIES} pauseLabel="Pause" playLabel="Play" />
        </div>
    );
}
