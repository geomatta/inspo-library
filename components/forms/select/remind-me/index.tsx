'use client';

import { createElement, useId, useSyncExternalStore, type ChangeEvent } from 'react';

import { cn } from '@/styles/utils';

import '../_assets/fonts/fonts.css';
import { ReactiveRuntime } from '../_shared/reactive-runtime';

import { reactiveCss } from './reactive';
import './remind-me.css';

export type RemindMeOption = {
    /** Minutes from now. */
    value: number;
    label: string;
};

export type RemindMeProps = {
    options: RemindMeOption[];
    title: string;
    subtitle: string;
    /** Label before the time. */
    atLabel: string;
    /** Hint handwriting beside the drum. Pass an empty string to hide it. */
    hint: string;
    /** Minutes selected at the start. Must match one option value. */
    defaultValue: number;
    /** Accessible name of the drum select. */
    drumLabel?: string;
    onChange?: (minutes: number) => void;
    name?: string;
    /** Language for the weekday and month names (a BCP 47 tag). Default: the page language. */
    locale?: string;
    className?: string;
};

const noopSubscribe = () => () => {};

export const RemindMe = ({
    options,
    title,
    subtitle,
    atLabel,
    hint,
    defaultValue,
    drumLabel = 'When',
    onChange,
    name = 'remind-in',
    locale,
    className,
}: RemindMeProps) => {
    const uid = useId();
    const hydrated = useSyncExternalStore(
        noopSubscribe,
        () => true,
        () => false,
    );

    // The time, the date, the figure animation and the hint are Reactive CSS rules
    // (see reactive.ts). React only renders the markup and forwards onChange.
    const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
        onChange?.(Number(event.target.value));
    };

    return (
        <article
            data-remind-me=""
            data-initial={defaultValue}
            aria-labelledby={`${uid}-title`}
            className={cn(className)}
        >
            <ReactiveRuntime />
            <style>{reactiveCss}</style>
            <header data-part="head">
                <h2 id={`${uid}-title`}>{title}</h2>
                <p data-part="sub">{subtitle}</p>
            </header>
            <select
                data-part="drum"
                name={name}
                aria-label={drumLabel}
                aria-describedby={`${uid}-when`}
                defaultValue={defaultValue}
                onChange={handleChange}
            >
                {hydrated && <button type="button">{createElement('selectedcontent')}</button>}
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
            {hint ? (
                <p data-part="hint" aria-hidden="true">
                    <span data-part="hint-label">{hint}</span>
                    <svg viewBox="0 0 50 100" focusable="false">
                        <path d="M2 98 C 1 60, 18 24, 48 3 M33 5 L49 2 L45 19" />
                    </svg>
                </p>
            ) : null}
            <p data-part="when" id={`${uid}-when`}>
                {atLabel}{' '}
                <b data-part="at" suppressHydrationWarning>
                    --:--
                </b>{' '}
                <span data-part="day" lang={locale} suppressHydrationWarning>
                    {' '}
                </span>
            </p>
        </article>
    );
};
