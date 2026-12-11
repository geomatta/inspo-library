'use client';

import { useEffect, useState, useSyncExternalStore, type ReactElement } from 'react';
import { flap } from 'torph/plugins/flap';
import { TextMorph } from 'torph/react';
import { cn } from '@/styles/utils';
import './torph-flap-boarding.css';

/**
 * Boarding pass: a ticket whose gate, time, seat and origin flip like a departure board.
 * The library `torph` (flap plugin) owns the flipping. This wrapper owns the ticket
 * layout, the notched stub and the timeline that plays the changes.
 */

const PLUGINS = [flap()];

const subscribeMotion = (notify: () => void): (() => void) => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    query.addEventListener('change', notify);
    return () => query.removeEventListener('change', notify);
};
const usePrefersReducedMotion = (): boolean =>
    useSyncExternalStore(
        subscribeMotion,
        () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        () => false,
    );

export type BoardingLeg = {
    /** Milliseconds from the start of the loop at which this leg applies. */
    at: number;
    gate: string;
    time: string;
    seat: string;
};

export type BoardingPassProps = {
    /** Small caps line at the top, for example flight and date. */
    heading: string;
    /** Origin code. Changes flip the letters. */
    origin: string;
    /** Destination code. Fixed. */
    destination: string;
    /** Timeline of values. The first leg is the resting state. */
    legs: readonly BoardingLeg[];
    /** Length of one loop in ms. Default 7500. */
    loopDuration?: number;
    labels: { gate: string; boards: string; seat: string };
    /** Accessible name of the plane icon, or empty to hide it. Default empty. */
    planeLabel?: string;
    /** Flip duration in ms. Default 1000. */
    flapDuration?: number;
    className?: string;
};

/** Which leg applies at `elapsed` ms: the last one whose `at` has passed. */
const legAt = (legs: readonly BoardingLeg[], elapsed: number): BoardingLeg => {
    let current = legs[0]!;
    for (const leg of legs) if (leg.at <= elapsed) current = leg;
    return current;
};

export function BoardingPass({
    heading,
    origin,
    destination,
    legs,
    loopDuration = 7500,
    labels,
    planeLabel = '',
    flapDuration = 1000,
    className,
}: BoardingPassProps): ReactElement {
    const reduced = usePrefersReducedMotion();
    const [elapsed, setElapsed] = useState(0);

    useEffect(() => {
        if (reduced || legs.length < 2) return;
        const started = performance.now();
        const id = window.setInterval(() => setElapsed((performance.now() - started) % loopDuration), 100);
        return () => window.clearInterval(id);
    }, [reduced, legs.length, loopDuration]);

    const { gate, time, seat } = legAt(legs, reduced ? 0 : elapsed);

    const field = (label: string, value: string): ReactElement => (
        <span data-part="field">
            <small>{label}</small>
            <TextMorph plugins={PLUGINS} duration={flapDuration}>
                {value}
            </TextMorph>
        </span>
    );

    return (
        <div data-torph="flap-boarding" className={cn('w-full', className)}>
            <div data-part="shadow">
                <article data-part="ticket" className="text-foreground">
                    <div data-part="main">
                        <span data-part="heading">{heading}</span>
                        <div data-part="route">
                            <TextMorph plugins={PLUGINS} duration={flapDuration}>
                                {origin}
                            </TextMorph>
                            <svg
                                viewBox="0 0 24 24"
                                data-part="plane"
                                {...(planeLabel ? { role: 'img', 'aria-label': planeLabel } : { 'aria-hidden': true })}
                            >
                                <path d="M21.5 10.75C22.33 10.75 23 11.31 23 12s-.67 1.25-1.5 1.25H14.5L9.75 21h-2l2.5-7.75h-5l-2 2.75H1.75l1-3.25v-1.5l-1-3.25h1.5l2 2.75h5L7.75 3h2l4.75 7.75z" />
                            </svg>
                            <span>{destination}</span>
                        </div>
                        <div data-part="fields">
                            {field(labels.gate, gate)}
                            {field(labels.boards, time)}
                        </div>
                    </div>
                    <div data-part="stub">{field(labels.seat, seat)}</div>
                </article>
            </div>
        </div>
    );
}
