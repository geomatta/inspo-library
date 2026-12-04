'use client';

import { createElement, useId, useMemo, useSyncExternalStore, type CSSProperties } from 'react';

import { ReactiveRuntime } from '../_shared/reactive-runtime';
import './pass.css';
import { buildReactiveCss } from './reactive';

export type PassSeat = {
    value: string;
    /** Taken: cannot be chosen, drawn hatched. */
    disabled?: boolean;
    /** Exit-row seat: green, shows the `exit` label in the Extra fact. */
    exit?: boolean;
};

export type PassEndpoint = { code: string; place: string; time: string };

export type PassLabels = {
    seat: string;
    place: string;
    extra: string;
    window: string;
    aisle: string;
    /** Extra fact for a normal seat. */
    free: string;
    /** Extra fact for an exit-row seat, for example a price and a perk. */
    exit: string;
};

export type PassProps = {
    /** Accessible name of the card. */
    label: string;
    from: PassEndpoint;
    to: PassEndpoint;
    /** Four seats per row, in order A B C D, row after row. */
    seats: PassSeat[];
    /** Column letters, shown above the seat map. */
    columns: [string, string, string, string];
    /** Letters that sit by the window. */
    windowColumns: string[];
    note: string;
    labels: PassLabels;
    /** The seat chosen at first, for example `14C`. */
    defaultValue: string;
    name?: string;
    id?: string;
    onValueChange?: (value: string) => void;
    className?: string;
    style?: CSSProperties;
};

const noopSubscribe = () => () => {};

export const Pass = ({
    label,
    from,
    to,
    seats,
    columns,
    windowColumns,
    note,
    labels,
    defaultValue,
    name,
    id,
    onValueChange,
    className,
    style,
}: PassProps) => {
    const autoId = useId();
    const selectId = id ?? `${autoId}-seat`;
    const noteId = `${autoId}-note`;
    const hydrated = useSyncExternalStore(
        noopSubscribe,
        () => true,
        () => false,
    );
    const reactiveCss = useMemo(
        () => buildReactiveCss({ seats, windowColumns, defaultValue, labels }),
        [seats, windowColumns, defaultValue, labels],
    );

    // Server HTML shows the facts for the first seat. Reactive CSS keeps them in step after that.
    const first = seats.find((item) => item.value === defaultValue);
    const kind = windowColumns.includes(defaultValue.slice(-1)) ? labels.window : labels.aisle;
    const extra = first?.exit ? labels.exit : labels.free;

    return (
        <article data-pass="" className={className} style={style} aria-label={label}>
            <style>{reactiveCss}</style>
            <ReactiveRuntime />
            <header data-part="route">
                <div>
                    <b data-part="code">{from.code}</b>
                    <span data-part="place">{`${from.place} ${from.time}`}</span>
                </div>
                <span data-part="plane" aria-hidden="true" />
                <div>
                    <b data-part="code">{to.code}</b>
                    <span data-part="place">{`${to.place} ${to.time}`}</span>
                </div>
            </header>
            <div data-part="seatrow">
                <div>
                    <label htmlFor={selectId} data-part="lab">
                        {labels.seat}
                    </label>
                    <select
                        id={selectId}
                        name={name}
                        data-part="seats"
                        defaultValue={defaultValue}
                        aria-describedby={noteId}
                        onChange={(event) => onValueChange?.(event.target.value)}
                    >
                        {/* Customizable select: the button mirrors the chosen seat. */}
                        {hydrated && (
                            <button type="button">
                                <span data-part="chair" aria-hidden="true" />
                                {createElement('selectedcontent')}
                            </button>
                        )}
                        <optgroup>
                            <legend>
                                {columns.map((column) => (
                                    <span key={column}>{column}</span>
                                ))}
                            </legend>
                            {seats.map((item) => (
                                <option
                                    key={item.value}
                                    value={item.value}
                                    disabled={item.disabled}
                                    data-exit={item.exit ? '' : undefined}
                                >
                                    {item.value}
                                </option>
                            ))}
                        </optgroup>
                    </select>
                </div>
                <dl data-part="facts" aria-live="polite">
                    <div>
                        <dt>{labels.place}</dt>
                        <dd data-part="kind">{kind}</dd>
                    </div>
                    <div>
                        <dt>{labels.extra}</dt>
                        <dd data-part="extra">{extra}</dd>
                    </div>
                </dl>
            </div>
            <p id={noteId} data-part="note">
                {note}
            </p>
        </article>
    );
};
