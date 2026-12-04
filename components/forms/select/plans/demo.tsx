'use client';

import { Plans, type PlansCurrency, type PlansTier } from './index';

// Test data: the component only lays out and styles what it is given.
const currencies: PlansCurrency[] = [
    { code: 'GBP', symbol: '£', name: 'Pound sterling' },
    { code: 'EUR', symbol: '€', name: 'Euro' },
    { code: 'USD', symbol: '$', name: 'US dollar' },
    { code: 'JPY', symbol: '¥', name: 'Japanese yen' },
    { code: 'SEK', symbol: 'kr', name: 'Swedish krona' },
    { code: 'INR', symbol: '₹', name: 'Indian rupee' },
];

const tiers: PlansTier[] = [
    {
        name: 'Starter',
        seats: '1 seat, 5 projects',
        prices: {
            GBP: '£9.00',
            EUR: '€11.00',
            USD: '$12.00',
            JPY: '¥1,780',
            SEK: 'SEK 125.00',
            INR: '₹1,010.00',
        },
    },
    {
        name: 'Team',
        seats: '10 seats, unlimited projects',
        featured: true,
        prices: {
            GBP: '£29.00',
            EUR: '€34.00',
            USD: '$38.00',
            JPY: '¥5,740',
            SEK: 'SEK 403.00',
            INR: '₹3,250.00',
        },
    },
    {
        name: 'Studio',
        seats: '50 seats, roles and audit log',
        prices: {
            GBP: '£79.00',
            EUR: '€92.00',
            USD: '$104.00',
            JPY: '¥15,640',
            SEK: 'SEK 1,098.00',
            INR: '₹8,850.00',
        },
    },
];

const Demo = () => (
    <div className="rounded-card border border-border bg-surface-raised p-6">
        <div className="mx-auto w-full max-w-[444px]">
            <Plans
                name="currency"
                title="Plans"
                subtitle="Billed monthly."
                note="Converted from pounds at example rates, rounded."
                hint="pick a currency"
                currencyLabel="Currency"
                currencies={currencies}
                tiers={tiers}
                defaultValue="EUR"
            />
        </div>
    </div>
);

export default Demo;
