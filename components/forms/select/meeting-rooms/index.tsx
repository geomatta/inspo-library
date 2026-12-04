'use client';

import {
    createElement,
    useId,
    useMemo,
    useSyncExternalStore,
    type ChangeEvent,
    type CSSProperties,
} from 'react';

import { cn } from '@/styles/utils';

import { ReactiveRuntime } from '../_shared/reactive-runtime';
import './meeting-rooms.css';
import { buildReactiveCss } from './reactive';

/**
 * One booking window inside the current hour. Bookings repeat every hour.
 * `from` and `to` are minutes of the hour (default 0 and 60).
 */
export type RoomSlot = {
    from?: number;
    to?: number;
    busy: boolean;
    /** Status text. With `until` the time is added: "Busy until" becomes "Busy until 12:00". */
    label: string;
    /** End of the window: this many hours after the current hour, at this minute. */
    until?: { hoursAhead: number; minute: number };
};

export type Room = {
    id: string;
    name: string;
    seats: number;
    /** Place on the floor plan, percent of the picker. */
    box: { x: number; y: number; w: number; h: number };
    /** Booking windows. A room with a busy window is disabled while that window is on. */
    slots: RoomSlot[];
};

export type MeetingRoomsProps = {
    title: string;
    subtitle?: string;
    rooms: Room[];
    /** Singular and plural of the seat count, for example `{ one: 'seat', other: 'seats' }`. */
    seatUnit: { one: string; other: string };
    /** Legend under the picker. */
    legend: { free: string; busy: string };
    /** Id of the initial room. It should be free now. */
    defaultRoom: string;
    /** Accessible name of the select. */
    selectLabel?: string;
    /** Name of the select in a form. */
    name?: string;
    onChange?: (room: string) => void;
    className?: string;
};

const noopSubscribe = () => () => {};

const boxStyle = (room: Room, index: number) =>
    ({
        '--meeting-rooms-x': `${room.box.x}%`,
        '--meeting-rooms-y': `${room.box.y}%`,
        '--meeting-rooms-w': `${room.box.w}%`,
        '--meeting-rooms-h': `${room.box.h}%`,
        '--meeting-rooms-i': index,
    }) as CSSProperties;

export const MeetingRooms = ({
    title,
    subtitle,
    rooms,
    seatUnit,
    legend,
    defaultRoom,
    selectLabel = 'Room',
    name,
    onChange,
    className,
}: MeetingRoomsProps) => {
    // The browser fills <selectedcontent> with a clone of the chosen option
    // before React hydrates, so the button renders after hydration only.
    const hydrated = useSyncExternalStore(
        noopSubscribe,
        () => true,
        () => false,
    );
    const titleId = useId();
    const reactiveCss = useMemo(() => buildReactiveCss(rooms), [rooms]);

    const onSelect = (event: ChangeEvent<HTMLSelectElement>) => onChange?.(event.target.value);

    return (
        <article data-meeting-rooms="" aria-labelledby={titleId} className={cn(className)}>
            <ReactiveRuntime />
            <style>{reactiveCss}</style>
            <header data-part="head">
                <h2 id={titleId}>{title}</h2>
                {subtitle ? <p data-part="sub">{subtitle}</p> : null}
            </header>
            <select
                data-part="plan"
                aria-label={selectLabel}
                name={name}
                defaultValue={defaultRoom}
                onChange={onSelect}
            >
                {hydrated && <button type="button">{createElement('selectedcontent')}</button>}
                {rooms.map((room, index) => (
                    <option key={room.id} value={room.id} style={boxStyle(room, index)}>
                        <b data-part="nm">{room.name}</b>{' '}
                        <span data-part="cap">
                            {room.seats} {room.seats === 1 ? seatUnit.one : seatUnit.other}
                        </span>{' '}
                        {/* Empty on purpose: Reactive CSS writes the status text from the clock. */}
                        <span data-part="st" data-room={room.id} />
                    </option>
                ))}
            </select>
            <p data-part="legend">
                <i data-part="dot" data-kind="free" aria-hidden="true" />
                {legend.free} <i data-part="dot" data-kind="busy" aria-hidden="true" />
                {legend.busy}
            </p>
        </article>
    );
};
