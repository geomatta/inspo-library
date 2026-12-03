'use client';

import { OrderSummary, type DeliveryOption, type OrderLine } from './index';

/** Test data. The component itself holds no content. */
const lines: OrderLine[] = [
    { name: 'Linen apron', price: 32 },
    { name: 'Enamel mug', price: 16 },
];

const options: DeliveryOption[] = [
    {
        label: 'Collect in store',
        detail: 'Ready tomorrow from 10:00',
        price: 0,
        arrival: { pattern: "'Ready to collect on 'EEEE d MMMM' from 10:00'", days: 1 },
    },
    {
        label: 'Standard',
        detail: '3 to 5 working days',
        price: 3.5,
        arrival: { pattern: "'Arrives by 'EEEE d MMMM", days: 5 },
    },
    {
        label: 'Next day',
        detail: 'Order by 20:00',
        price: 6.9,
        arrival: { pattern: "'Arrives 'EEEE d MMMM", days: 1 },
    },
    {
        label: 'Same day courier',
        detail: 'Order by 14:00',
        price: 12,
        arrival: { pattern: "'Arrives today, 'EEEE d MMMM', by 21:00'", days: 0 },
    },
];

const Demo = () => (
    <div className="rounded-card border border-border bg-surface-raised p-6">
        <div className="mx-auto w-full max-w-[27.75rem] pb-8">
            <OrderSummary
                name="delivery"
                title="Your order"
                subtitle="2 items"
                lines={lines}
                options={options}
                currency="GBP"
                defaultPrice={3.5}
                labels={{
                    select: 'Delivery',
                    items: 'Items',
                    delivery: 'Delivery',
                    total: 'Total',
                    free: 'Free',
                }}
            />
        </div>
    </div>
);

export default Demo;
