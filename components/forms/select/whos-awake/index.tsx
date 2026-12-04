'use client';

import { createElement, useId, useSyncExternalStore, type CSSProperties } from 'react';

import { ReactiveRuntime } from '../_shared/reactive-runtime';
import { reactiveCss } from './reactive';
import './whos-awake.css';

export type WhosAwakeTeammate = {
    /** IANA time zone, also the option value. */
    zone: string;
    name: string;
    place: string;
    /** Two letters in the round badge. */
    initials: string;
    /** Badge hue, 0 to 360. */
    hue: number;
};

export type WhosAwakeProps = {
    title: string;
    subtitle: string;
    /** Accessible name of the select. */
    selectLabel: string;
    /** Line shown while the chosen teammate is awake. */
    awakeText: string;
    /** Line shown while the chosen teammate is asleep. */
    asleepText: string;
    teammates: WhosAwakeTeammate[];
    /** Zone selected at first. Defaults to the first teammate. */
    defaultValue?: string;
    onValueChange?: (zone: string) => void;
    name?: string;
    /** First local hour (0 to 23) a teammate counts as awake. */
    awakeFrom?: number;
    /** First local hour (0 to 24) a teammate counts as asleep again. */
    awakeUntil?: number;
    /** Language of the clock text (day and month names). */
    lang?: string;
    className?: string;
    style?: CSSProperties;
};

const noopSubscribe = () => () => {};

export const WhosAwake = ({
    title,
    subtitle,
    selectLabel,
    awakeText,
    asleepText,
    teammates,
    defaultValue,
    onValueChange,
    name,
    awakeFrom = 7,
    awakeUntil = 22,
    lang = 'en',
    className,
    style,
}: WhosAwakeProps) => {
    const headingId = useId();
    const initial = defaultValue ?? teammates[0]?.zone ?? '';

    // Browsers fill <selectedcontent> before React hydrates: render the button
    // after hydration only. Server HTML is a plain native select.
    const hydrated = useSyncExternalStore(
        noopSubscribe,
        () => true,
        () => false,
    );

    return (
        <article
            data-whos-awake=""
            data-zone={initial}
            data-from={awakeFrom}
            data-until={awakeUntil}
            lang={lang}
            aria-labelledby={headingId}
            className={className}
            style={style}
        >
            <ReactiveRuntime />
            <style>{reactiveCss}</style>
            <header data-part="head">
                <div>
                    <h2 id={headingId}>{title}</h2>
                    <p data-part="sub">{subtitle}</p>
                </div>
            </header>
            <select
                data-part="select"
                name={name}
                aria-label={selectLabel}
                defaultValue={initial}
                onChange={(event) => onValueChange?.(event.target.value)}
            >
                {/* Customizable select: the button mirrors the chosen option. */}
                {hydrated && <button type="button">{createElement('selectedcontent')}</button>}
                {teammates.map((mate, index) => (
                    <option
                        key={mate.zone}
                        value={mate.zone}
                        style={{ '--i': index } as CSSProperties}
                    >
                        <span
                            data-part="ico"
                            aria-hidden="true"
                            style={{ '--h': mate.hue } as CSSProperties}
                        >
                            {mate.initials}
                        </span>
                        <span data-part="txt" data-tz={mate.zone}>
                            {mate.name}
                            <span data-part="sep"> - </span>
                            <span data-part="desc">{mate.place}</span>
                        </span>
                        <span data-part="sep"> </span>
                        <span data-part="aside" data-tz={mate.zone}>
                            --:--
                        </span>
                    </option>
                ))}
            </select>
            <div data-part="face">
                <p data-part="big">
                    <span data-part="hm">--:--</span>
                    <span data-part="seconds" aria-hidden="true">
                        --
                    </span>
                </p>
                <p data-part="day">&nbsp;</p>
                <p data-part="say" aria-live="polite">
                    <span data-part="awake-text">{awakeText}</span>
                    <span data-part="asleep-text">{asleepText}</span>
                </p>
            </div>
        </article>
    );
};
