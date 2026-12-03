'use client';

import { Pass, type PassLabels, type PassSeat } from './index';

// Test data: the flight, the seat plan and every word. The component only draws them.
const ROWS: Array<{ row: number; taken: string; exit?: boolean }> = [
    { row: 10, taken: 'BD' },
    { row: 11, taken: 'AC' },
    { row: 12, taken: 'C', exit: true },
    { row: 13, taken: 'BC' },
    { row: 14, taken: 'ACD' },
    { row: 15, taken: 'D' },
];

const seats: PassSeat[] = ROWS.flatMap(({ row, taken, exit }) =>
    ['A', 'B', 'C', 'D'].map((letter) => ({
        value: `${row}${letter}`,
        disabled: taken.includes(letter),
        exit: Boolean(exit),
    })),
);

const labels: PassLabels = {
    seat: 'Seat',
    place: 'Place',
    extra: 'Extra',
    window: 'Window',
    aisle: 'Aisle',
    free: 'Free',
    exit: '£18, legroom',
};

const windowColumns = ['A', 'D'];

const Demo = () => (
    <div className="rounded-card border border-border bg-surface-raised p-6">
        <div className="mx-auto w-full max-w-[27.75rem]">
            <Pass
                label="Boarding pass LIS to OSL"
                from={{ code: 'LIS', place: 'Lisbon', time: '07:40' }}
                to={{ code: 'OSL', place: 'Oslo', time: '12:15' }}
                seats={seats}
                columns={['A', 'B', 'C', 'D']}
                windowColumns={windowColumns}
                note="Row 12 is the exit row: more legroom, £18."
                labels={labels}
                defaultValue="14C"
            />
        </div>
    </div>
);

export default Demo;
