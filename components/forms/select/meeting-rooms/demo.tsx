'use client';

import { MeetingRooms, type Room } from './index';

// Test data: everything below is sample content, not part of the component.
// The bookings are made up; each window repeats every hour.
const rooms: Room[] = [
    {
        id: 'harbour',
        name: 'Harbour',
        seats: 12,
        box: { x: 0, y: 0, w: 38, h: 46 },
        slots: [{ busy: true, label: 'Busy until', until: { hoursAhead: 1, minute: 0 } }],
    },
    {
        id: 'atlas',
        name: 'Atlas',
        seats: 8,
        box: { x: 38, y: 0, w: 30, h: 46 },
        slots: [
            { to: 30, busy: true, label: 'Busy until', until: { hoursAhead: 0, minute: 30 } },
            { from: 30, busy: false, label: 'Free until', until: { hoursAhead: 1, minute: 0 } },
        ],
    },
    {
        id: 'juniper',
        name: 'Juniper',
        seats: 4,
        box: { x: 68, y: 0, w: 32, h: 46 },
        slots: [
            { to: 30, busy: false, label: 'Free until', until: { hoursAhead: 0, minute: 30 } },
            { from: 30, busy: true, label: 'Busy until', until: { hoursAhead: 1, minute: 0 } },
        ],
    },
    {
        id: 'loft',
        name: 'Loft',
        seats: 6,
        box: { x: 0, y: 62, w: 34, h: 38 },
        slots: [{ busy: false, label: 'Free for the day' }],
    },
    {
        id: 'booth1',
        name: 'Booth 1',
        seats: 1,
        box: { x: 34, y: 62, w: 22, h: 38 },
        slots: [{ busy: false, label: 'Free until', until: { hoursAhead: 2, minute: 0 } }],
    },
    {
        id: 'booth2',
        name: 'Booth 2',
        seats: 1,
        box: { x: 56, y: 62, w: 22, h: 38 },
        slots: [
            { to: 15, busy: true, label: 'Busy until', until: { hoursAhead: 0, minute: 45 } },
            { from: 15, busy: false, label: 'Free until', until: { hoursAhead: 1, minute: 45 } },
        ],
    },
];

const Demo = () => (
    <div className="rounded-card border border-border bg-surface-raised p-6">
        <div className="mx-auto w-full max-w-[27.75rem] pb-60">
            <MeetingRooms
                title="Meeting rooms"
                subtitle="Third floor · bookings are made up"
                rooms={rooms}
                seatUnit={{ one: 'seat', other: 'seats' }}
                legend={{ free: 'free', busy: 'busy, cannot be booked' }}
                defaultRoom="loft"
                name="room"
            />
        </div>
    </div>
);

export default Demo;
