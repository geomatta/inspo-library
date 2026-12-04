'use client';

import { WhosAwake, type WhosAwakeTeammate } from './index';

// Test data: the component only lays out and styles what it is given.
const teammates: WhosAwakeTeammate[] = [
    { zone: 'America/New_York', name: 'Maya Ruiz', place: 'New York', initials: 'MR', hue: 250 },
    { zone: 'Europe/Lisbon', name: 'Inês Moura', place: 'Lisbon', initials: 'IM', hue: 30 },
    { zone: 'Africa/Nairobi', name: 'Amani Otieno', place: 'Nairobi', initials: 'AO', hue: 140 },
    { zone: 'Asia/Kolkata', name: 'Priya Nair', place: 'Bengaluru', initials: 'PN', hue: 70 },
    { zone: 'Asia/Tokyo', name: 'Haruto Sato', place: 'Tokyo', initials: 'HS', hue: 0 },
    { zone: 'Australia/Sydney', name: 'Liam Walsh', place: 'Sydney', initials: 'LW', hue: 200 },
];

const Demo = () => (
    <div className="rounded-card border border-border bg-surface-raised p-6">
        <div className="mx-auto w-full max-w-[444px]">
            <WhosAwake
                name="teammate"
                title="Who's awake?"
                subtitle="Pick a teammate before you call."
                selectLabel="Teammate"
                awakeText="Awake. A good time to call."
                asleepText="Probably asleep. Send a message instead."
                teammates={teammates}
                defaultValue="Europe/Lisbon"
            />
        </div>
    </div>
);

export default Demo;
