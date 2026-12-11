'use client';

import type { ReactElement } from 'react';
import { TeamPlan } from './index';

// Test data: title, price per seat, currency, starting seats and copy. The component takes them through props.
export default function TeamPlanDemo(): ReactElement {
    return (
        <div className="mx-auto w-full max-w-[22rem] text-foreground">
            <TeamPlan
                title="Team plan"
                priceSuffix="/ month"
                seatsLabel="Seats"
                pricePerSeat={12}
                currency="USD"
                initialSeats={8}
            />
        </div>
    );
}
