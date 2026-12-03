'use client';

import { AlarmDial, type AlarmDialLabels } from './index';

// Test data: everything below is sample content, not part of the component.
const labels: AlarmDialLabels = {
    ringsIn: 'Rings in',
    hours: 'h',
    minutes: 'min',
    today: 'today',
    tomorrow: 'tomorrow',
};

const Demo = () => (
    <div className="rounded-card border border-border bg-surface-raised p-6">
        <div className="mx-auto w-full max-w-[27.75rem] pb-72">
            <AlarmDial
                title="Alarm"
                subtitle="Weekdays"
                hintLabel="tap the hour"
                labels={labels}
                defaultHour={7}
                defaultMinute={30}
                hourName="hour"
                minuteName="minute"
            />
        </div>
    </div>
);

export default Demo;
