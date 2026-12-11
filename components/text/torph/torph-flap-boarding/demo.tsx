'use client';

import { useSyncExternalStore, type ReactElement } from 'react';
import { BoardingPass, type BoardingLeg } from './index';

// Test data: flight line, airports, the timeline of gate, time and seat changes, labels.

// The nearest big airport to the viewer, from their time zone: no lookup leaves the page.
const AIRPORTS: Record<string, string> = {
    'Australia/Melbourne': 'MEL',
    'Australia/Sydney': 'SYD',
    'Australia/Brisbane': 'BNE',
    'Australia/Perth': 'PER',
    'Australia/Adelaide': 'ADL',
    'Australia/Hobart': 'HBA',
    'Australia/Darwin': 'DRW',
    'Pacific/Auckland': 'AKL',
    'Asia/Tokyo': 'HND',
    'Asia/Singapore': 'SIN',
    'Asia/Hong_Kong': 'HKG',
    'Asia/Shanghai': 'PVG',
    'Asia/Seoul': 'ICN',
    'Asia/Bangkok': 'BKK',
    'Asia/Kolkata': 'DEL',
    'Asia/Calcutta': 'DEL',
    'Asia/Dubai': 'DXB',
    'Europe/London': 'LHR',
    'Europe/Dublin': 'DUB',
    'Europe/Paris': 'CDG',
    'Europe/Berlin': 'BER',
    'Europe/Amsterdam': 'AMS',
    'Europe/Madrid': 'MAD',
    'Europe/Rome': 'FCO',
    'Europe/Lisbon': 'LIS',
    'Europe/Zurich': 'ZRH',
    'Europe/Stockholm': 'ARN',
    'Europe/Istanbul': 'IST',
    'Africa/Cairo': 'CAI',
    'America/New_York': 'JFK',
    'America/Chicago': 'ORD',
    'America/Denver': 'DEN',
    'America/Los_Angeles': 'LAX',
    'America/Toronto': 'YYZ',
    'America/Vancouver': 'YVR',
    'America/Mexico_City': 'MEX',
    'America/Sao_Paulo': 'GRU',
    'Africa/Johannesburg': 'JNB',
};
const DESTINATION = 'MEL';
const FALLBACK = 'SYD'; // the server's guess, and anyone already in Melbourne's

const here = (): string => AIRPORTS[Intl.DateTimeFormat().resolvedOptions().timeZone] ?? FALLBACK;
const never = (): (() => void) => () => {};
/** The viewer's airport; the server renders the fallback and the client flaps it over. */
const useOrigin = (): string => {
    const origin = useSyncExternalStore(never, here, () => FALLBACK);
    return origin === DESTINATION ? FALLBACK : origin;
};

// One beat in the source is 1000 ms here.
const LEGS: BoardingLeg[] = [
    { at: 0, gate: 'B12', time: '09:40', seat: '14A' },
    { at: 1500, gate: 'C04', time: '09:40', seat: '14A' },
    { at: 3000, gate: 'C04', time: '10:25', seat: '14A' },
    { at: 4500, gate: 'C04', time: '10:25', seat: '03C' },
    { at: 6000, gate: 'C04', time: '10:25', seat: '03C' },
];

export default function BoardingPassDemo(): ReactElement {
    const origin = useOrigin();
    return (
        <div className="mx-auto w-full max-w-[36rem] rounded-panel border border-border bg-surface p-4">
            <BoardingPass
                heading="TA 218 · Fri 12 Dec"
                origin={origin}
                destination={DESTINATION}
                legs={LEGS}
                labels={{ gate: 'Gate', boards: 'Boards', seat: 'Seat' }}
            />
        </div>
    );
}
