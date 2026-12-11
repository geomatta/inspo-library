'use client';

import { useEffect, useState, type ReactElement } from 'react';
import { Wallet, usePrefersReducedMotion } from './index';

// Test data: the four wallet states, the avatar and the timing. Not part of the component.
const STATES = ['Connect wallet', 'Connecting…', '0xd55a…d2685', 'lochie.eth'];
const INTERVAL = 1800;

// A neutral round placeholder as a data URI, so the demo needs no remote file.
const AVATAR =
    "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'><circle cx='10' cy='10' r='10' fill='%239a5700'/><circle cx='10' cy='8' r='3.2' fill='%23fffaf0'/><path d='M3.8 16.4a6.6 6.6 0 0 1 12.4 0A9.9 9.9 0 0 1 10 20a9.9 9.9 0 0 1-6.2-3.6Z' fill='%23fffaf0'/></svg>";

// Reduced motion holds at the first state, so the label stays readable.
function useCycle(length: number, interval: number): number {
    const [index, setIndex] = useState(0);
    const reducedMotion = usePrefersReducedMotion();

    useEffect(() => {
        if (reducedMotion) return;
        const id = window.setInterval(() => setIndex((i) => (i + 1) % length), interval);
        return () => window.clearInterval(id);
    }, [length, interval, reducedMotion]);

    return index;
}

export default function WalletDemo(): ReactElement {
    const index = useCycle(STATES.length, INTERVAL);

    return (
        <div className="mx-auto flex min-h-[10rem] w-full max-w-[24rem] items-center justify-center rounded-panel border border-border bg-surface-raised p-6">
            <Wallet label={STATES[index]!} avatarSrc={index >= 2 ? AVATAR : undefined} />
        </div>
    );
}
