'use client';

import { useState, type ReactElement } from 'react';
import { RollingNumber } from '@kitlangton/rolling-number/react';
import '@kitlangton/rolling-number/styles.css';
import { ShopPrice } from './index';

// Test data: product copy, the price step, the shirt drawing and the starting total.
const line = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
} as const;

function ShirtGraphic(): ReactElement {
    return (
        <svg viewBox="0 0 120 120" width={72} height={72} aria-hidden="true" {...line}>
            <path d="M45 18 27 23 10 43 28 59 37 50v53h46V50l9 9 18-16-17-20-18-5c-1 16-29 16-30 0Z" />
            <path d="M48 18c2 10 22 10 24 0" />
            <path d="M37 50l-3-19m49 19 3-19" opacity=".5" />
        </svg>
    );
}

const currency: Intl.NumberFormatOptions = { style: 'currency', currency: 'USD', maximumFractionDigits: 0 };

export default function ShopPriceDemo(): ReactElement {
    const [revenue, setRevenue] = useState({ value: 8240, animated: true });

    return (
        <div className="mx-auto w-full max-w-[28rem]">
            <ShopPrice
                heading="Shop"
                name="Studio tee"
                detail="Washed black · $125"
                buyLabel="Buy"
                buyAriaLabel="Buy Studio tee"
                art={<ShirtGraphic />}
                onBuy={(pointer) => setRevenue((current) => ({ value: current.value + 125, animated: pointer }))}
            >
                <div className="flex items-baseline justify-between gap-4">
                    <span className="text-xs text-muted">Revenue</span>
                    <div className="text-[2rem] font-medium leading-[1.25] tracking-[-0.055em] [font-variant-numeric:tabular-nums]">
                        <RollingNumber value={revenue.value} format={currency} animated={revenue.animated} />
                    </div>
                </div>
            </ShopPrice>
        </div>
    );
}
