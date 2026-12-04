'use client';

import { createElement, useId, useMemo, useSyncExternalStore, type CSSProperties } from 'react';

import { ReactiveRuntime } from '../_shared/reactive-runtime';
import './table-booking.css';
import { buildReactiveCss } from './reactive';

export type TableBookingLabels = {
    today: string;
    tomorrow: string;
    /** Short form shown on the day tile. */
    tomorrowShort: string;
};

export type TableBookingProps = {
    title: string;
    subtitle: string;
    /** Accessible name of the day select. */
    label: string;
    /** Booking time, shown in the summary line. */
    time: string;
    /** Party text in the summary line, for example "table for two". */
    party: string;
    labels: TableBookingLabels;
    /** How many days the strip offers. */
    days?: number;
    /** BCP 47 locale for weekday and month names. Default: the page language. */
    locale?: string;
    /** Date pattern of the summary, for example `d MMMM` (see Reactive CSS `format()`). */
    dateFormat?: string;
    name?: string;
    id?: string;
    /** Days from today: 0 is today. */
    defaultValue?: number;
    onValueChange?: (value: number) => void;
    className?: string;
    style?: CSSProperties;
};

const noopSubscribe = () => () => {};

export const TableBooking = ({
    title,
    subtitle,
    label,
    time,
    party,
    labels,
    days = 7,
    locale,
    dateFormat = 'd MMMM',
    name,
    id,
    defaultValue = 1,
    onValueChange,
    className,
    style,
}: TableBookingProps) => {
    const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
    const hydrated = useSyncExternalStore(
        noopSubscribe,
        () => true,
        () => false,
    );
    const reactiveCss = useMemo(
        () =>
            buildReactiveCss({
                uid,
                days,
                defaultValue,
                dateFormat,
                labels: { today: labels.today, tomorrow: labels.tomorrow },
            }),
        [uid, days, defaultValue, dateFormat, labels.today, labels.tomorrow],
    );

    // Server HTML cannot know the date. It shows the labels and "+n". The runtime writes the real
    // weekday, day number and date in the browser.
    const offsets = Array.from({ length: days }, (_, offset) => offset);
    const short = (offset: number) => {
        if (offset === 0) return labels.today;
        if (offset === 1) return labels.tomorrowShort;
        return `+${offset}`;
    };
    const first = [labels.today, labels.tomorrow][defaultValue] ?? '';

    return (
        <article
            data-table-booking={uid}
            lang={locale}
            className={className}
            style={style}
        >
            <style>{reactiveCss}</style>
            <ReactiveRuntime />
            <header data-part="head">
                <h2>{title}</h2>
                <p data-part="sub">{subtitle}</p>
            </header>
            <select
                id={id}
                name={name}
                data-part="week"
                aria-label={label}
                defaultValue={String(defaultValue)}
                onChange={(event) => onValueChange?.(Number(event.target.value))}
            >
                {/* Customizable select: the button shows the chosen day as a calendar tile. */}
                {hydrated && <button type="button">{createElement('selectedcontent')}</button>}
                {offsets.map((offset) => (
                    <option key={offset} value={String(offset)}>
                        <span data-part="wd" data-k={offset}>
                            {short(offset)}
                        </span>
                        <span data-part="sep"> </span>
                        <span data-part="dn" data-k={offset} />
                    </option>
                ))}
            </select>
            <p data-part="booked" aria-live="polite">
                <span data-part="on">{first}</span>
                <span data-part="full">
                    <span data-part="date" />
                    <span>{`${time}, ${party}`}</span>
                </span>
            </p>
        </article>
    );
};
