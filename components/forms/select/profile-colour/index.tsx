'use client';

import { createElement, useId, useMemo, useSyncExternalStore, type CSSProperties } from 'react';

import '../_assets/fonts/fonts.css';
import { ReactiveRuntime } from '../_shared/reactive-runtime';
import './profile-colour.css';
import { buildReactiveCss } from './reactive';

export type ProfileColour = {
    name: string;
    /** OKLCH hue, 0 to 360. It is also the option value, so keep hues unique. */
    hue: number;
};

export type ProfileColourPerson = {
    initials: string;
    name: string;
    handle: string;
    replies: number;
    /** Word after the number in the meta line, e.g. `replies`. */
    repliesLabel: string;
    badge: string;
    reply: string;
};

export type ProfileColourProps = {
    title: string;
    subtitle: string;
    /** Accessible name of the select. */
    selectLabel: string;
    /** Accessible name of the random button. */
    rollLabel: string;
    /** Handwritten hint over the random button. Hidden after the first change. */
    hint: string;
    colours: ProfileColour[];
    person: ProfileColourPerson;
    /** Hue selected at first. Defaults to the first colour. */
    defaultHue?: number;
    onHueChange?: (hue: number) => void;
    name?: string;
    className?: string;
    style?: CSSProperties;
};

const noopSubscribe = () => () => {};

export const ProfileColourSelect = ({
    title,
    subtitle,
    selectLabel,
    rollLabel,
    hint,
    colours,
    person,
    defaultHue,
    onHueChange,
    name,
    className,
    style,
}: ProfileColourProps) => {
    const headingId = useId();
    const initial = defaultHue ?? colours[0]?.hue ?? 180;
    const css = useMemo(() => buildReactiveCss(colours.map((colour) => colour.hue)), [colours]);

    const hydrated = useSyncExternalStore(
        noopSubscribe,
        () => true,
        () => false,
    );

    return (
        <article
            data-profile-colour=""
            data-hue={initial}
            lang="en"
            aria-labelledby={headingId}
            className={className}
            style={style}
        >
            <ReactiveRuntime />
            <style>{css}</style>
            <header data-part="head">
                <div>
                    <h2 id={headingId}>{title}</h2>
                    <p data-part="sub">{subtitle}</p>
                </div>
            </header>
            <div data-part="pick">
                <select
                    data-part="select"
                    name={name}
                    aria-label={selectLabel}
                    defaultValue={String(initial)}
                    onChange={(event) => onHueChange?.(Number(event.target.value))}
                >
                    {/* Customizable select: the button mirrors the chosen option. */}
                    {hydrated && <button type="button">{createElement('selectedcontent')}</button>}
                    {colours.map((colour, index) => (
                        <option
                            key={colour.hue}
                            value={String(colour.hue)}
                            style={{ '--i': index } as CSSProperties}
                        >
                            <span
                                data-part="ico"
                                data-dot=""
                                aria-hidden="true"
                                style={{ '--dot-hue': colour.hue } as CSSProperties}
                            />
                            <span data-part="txt">{colour.name}</span>
                        </option>
                    ))}
                </select>
                <button data-part="roll" type="button" aria-label={rollLabel}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
                        <circle cx="8.5" cy="8.5" r="1.4" />
                        <circle cx="15.5" cy="15.5" r="1.4" />
                        <circle cx="12" cy="12" r="1.4" />
                        <circle cx="15.5" cy="8.5" r="1.4" />
                        <circle cx="8.5" cy="15.5" r="1.4" />
                    </svg>
                </button>
                <p data-part="hint" aria-hidden="true">
                    <span data-part="hint-label">{hint}</span>
                    <svg viewBox="0 0 50 100">
                        <path d="M2 98 C 1 60, 18 24, 48 3 M33 5 L49 2 L45 19" />
                    </svg>
                </p>
            </div>
            <div data-part="profile">
                <span data-part="avatar" aria-hidden="true">
                    {person.initials}
                </span>
                <div data-part="who">
                    <b>{person.name}</b>
                    <span>
                        {person.handle} · {person.replies} {person.repliesLabel}
                    </span>
                </div>
                <span data-part="badge">{person.badge}</span>
                <p data-part="reply">{person.reply}</p>
            </div>
        </article>
    );
};
