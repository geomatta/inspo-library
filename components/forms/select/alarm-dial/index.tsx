'use client';

import {
    createElement,
    useId,
    useRef,
    useState,
    useSyncExternalStore,
    type CSSProperties,
} from 'react';

import { cn } from '@/styles/utils';

import { ReactiveRuntime } from '../_shared/reactive-runtime';
import '../_assets/fonts/fonts.css';
import './alarm-dial.css';
import { reactiveCss } from './reactive';

/** Words of the "Rings in 20 h 27 min, tomorrow" line. Test data: pass your own language. */
export type AlarmDialLabels = {
    ringsIn: string;
    hours: string;
    minutes: string;
    today: string;
    tomorrow: string;
};

export type AlarmDialProps = {
    /** Card title. */
    title: string;
    /** Line under the title. */
    subtitle?: string;
    /** Words of the live line. */
    labels: AlarmDialLabels;
    /** Initial hour, 0 to 23. */
    defaultHour: number;
    /** Initial minute. Must be one of `minuteOptions`. */
    defaultMinute: number;
    /** Minutes offered by the second picker. Default: quarters. */
    minuteOptions?: number[];
    /** Handwritten hint shown until the dial is first used. Omit to hide it. */
    hintLabel?: string;
    /** Accessible name of the hour select. */
    hourLabel?: string;
    /** Accessible name of the minute select. */
    minuteLabel?: string;
    /** Name of the hour select in a form. */
    hourName?: string;
    /** Name of the minute select in a form. */
    minuteName?: string;
    onChange?: (time: { hour: number; minute: number }) => void;
    className?: string;
};

const QUARTERS = [0, 15, 30, 45];
/** 01 to 23, then 00 at the top of the inner ring (k = 24). */
const HOURS = [...Array.from({ length: 23 }, (_, i) => i + 1), 0];

const pad = (n: number) => String(n).padStart(2, '0');

const noopSubscribe = () => () => {};

/** Time until the next occurrence of hour:minute. Today if it has not passed. */
export const ringsIn = (nowMinuteOfDay: number, hour: number, minute: number) => {
    let diff = hour * 60 + minute - nowMinuteOfDay;
    const today = diff >= 0;
    if (!today) diff += 1440;
    return { hours: Math.floor(diff / 60), minutes: diff % 60, today };
};

export const AlarmDial = ({
    title,
    subtitle,
    labels,
    defaultHour,
    defaultMinute,
    minuteOptions = QUARTERS,
    hintLabel,
    hourLabel = 'Hour',
    minuteLabel = 'Minutes',
    hourName,
    minuteName,
    onChange,
    className,
}: AlarmDialProps) => {
    // The browser fills <selectedcontent> with a clone of the chosen option
    // before React hydrates, so the button renders after hydration only.
    const hydrated = useSyncExternalStore(
        noopSubscribe,
        () => true,
        () => false,
    );
    const titleId = useId();
    const hourRef = useRef<HTMLSelectElement>(null);
    const minuteRef = useRef<HTMLSelectElement>(null);
    // The only React state: the screen-reader sentence. The visible line is Reactive CSS.
    const [announce, setAnnounce] = useState('');

    const handleChange = () => {
        const hour = Number(hourRef.current?.value);
        const minute = Number(minuteRef.current?.value);
        onChange?.({ hour, minute });
        const now = new Date();
        const next = ringsIn(now.getHours() * 60 + now.getMinutes(), hour, minute);
        setAnnounce(
            `${labels.ringsIn} ${next.hours} ${labels.hours} ${next.minutes} ${labels.minutes}, ${next.today ? labels.today : labels.tomorrow}`,
        );
    };

    return (
        <article
            data-alarm-dial=""
            data-hour={defaultHour}
            data-minute={defaultMinute}
            aria-labelledby={titleId}
            className={cn(className)}
            onChange={handleChange}
        >
            <ReactiveRuntime />
            <style>{reactiveCss}</style>
            <header data-part="head">
                <h2 id={titleId}>{title}</h2>
                {subtitle ? <p data-part="sub">{subtitle}</p> : null}
            </header>
            <div data-part="digits">
                <select
                    ref={hourRef}
                    data-part="hours"
                    aria-label={hourLabel}
                    name={hourName}
                    defaultValue={String(defaultHour)}
                >
                    {hydrated && <button type="button">{createElement('selectedcontent')}</button>}
                    {HOURS.map((value) => (
                        <option
                            key={value}
                            value={String(value)}
                            style={{ '--alarm-dial-k': value === 0 ? 24 : value } as CSSProperties}
                        >
                            {pad(value)}
                        </option>
                    ))}
                </select>
                <span data-part="colon" aria-hidden="true">
                    :
                </span>
                <select
                    ref={minuteRef}
                    data-part="mins"
                    aria-label={minuteLabel}
                    name={minuteName}
                    defaultValue={String(defaultMinute)}
                >
                    {hydrated && <button type="button">{createElement('selectedcontent')}</button>}
                    {minuteOptions.map((value) => (
                        <option key={value} value={String(value)}>
                            {pad(value)}
                        </option>
                    ))}
                </select>
            </div>
            {hintLabel ? (
                <p data-part="hint" aria-hidden="true">
                    <span data-part="hint-label">{hintLabel}</span>
                    {/* Same drawing as assets/hint-arrow.svg, inline so it takes currentColor. */}
                    <svg viewBox="0 0 50 100">
                        <path d="M2 98 C 1 60, 18 24, 48 3 M33 5 L49 2 L45 19" />
                    </svg>
                </p>
            ) : null}
            <p data-part="rings">
                {labels.ringsIn} <b data-part="rings-h">0</b> {labels.hours}{' '}
                <b data-part="rings-m">0</b> {labels.minutes},{' '}
                <span data-part="today">{labels.today}</span>
                <span data-part="tomorrow">{labels.tomorrow}</span>
            </p>
            <span role="status" className="sr-only">
                {announce}
            </span>
        </article>
    );
};
