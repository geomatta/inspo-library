'use client';

import { TableBooking } from './index';

// Test data: the restaurant, the time, the party and the day words. The component only draws them.
const labels = { today: 'Today', tomorrow: 'Tomorrow', tomorrowShort: 'Tmrw' };

const Demo = () => (
    <div className="rounded-card border border-border bg-surface-raised p-6">
        <div className="mx-auto w-full max-w-[27.75rem]">
            <TableBooking
                title="Book a table"
                subtitle="Two people, 19:30, Osteria Nove"
                label="Day"
                time="19:30"
                party="table for two"
                labels={labels}
                locale="en-GB"
                defaultValue={1}
            />
        </div>
    </div>
);

export default Demo;
