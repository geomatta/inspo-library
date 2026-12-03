'use client';

import { createElement, useMemo, useSyncExternalStore, type CSSProperties } from 'react';

import { ReactiveRuntime } from '../_shared/reactive-runtime';
import './stay-rating.css';
import { buildReactiveCss } from './reactive';

type Five<T> = [T, T, T, T, T];

export type StayRatingProps = {
    title: string;
    subtitle: string;
    /** Accessible name of the select. */
    label: string;
    /** Words for 1 to 5 stars. */
    words: Five<string>;
    /** Text of the empty choice, shown in the closed control. */
    emptyLabel: string;
    /** Other guests: how many gave 1, 2, 3, 4 and 5 stars. */
    distribution: Five<number>;
    /** Reviews other guests wrote. */
    reviewCount: number;
    /** Accessible name of the "other guests" list. */
    guestsLabel: string;
    /** Count line. `yours` is true when the visitor has rated, then `total` includes the visitor. */
    countLabel: (total: number, yours: boolean) => string;
    /** Screen reader text of one bar row. */
    barLabel: (count: number) => string;
    /** 0 means no rating yet. */
    defaultValue?: number;
    name?: string;
    id?: string;
    onValueChange?: (value: number) => void;
    className?: string;
    style?: CSSProperties;
};

const STARS = [1, 2, 3, 4, 5] as const;

const noopSubscribe = () => () => {};

export const StayRating = ({
    title,
    subtitle,
    label,
    words,
    emptyLabel,
    distribution,
    reviewCount,
    guestsLabel,
    countLabel,
    barLabel,
    defaultValue = 0,
    name,
    id,
    onValueChange,
    className,
    style,
}: StayRatingProps) => {
    // Hydrate first: the browser fills <selectedcontent> before React runs.
    const hydrated = useSyncExternalStore(
        noopSubscribe,
        () => true,
        () => false,
    );
    const reactiveCss = useMemo(
        () =>
            buildReactiveCss({ defaultValue, distribution, reviewCount, countLabel, barLabel }),
        [defaultValue, distribution, reviewCount, countLabel, barLabel],
    );

    const max = Math.max(...distribution) + 1;
    // Server HTML shows the first rating. Reactive CSS keeps the text in step after that.
    const rated = defaultValue > 0;

    return (
        <article data-stay-rating="" className={className} style={style}>
            <style>{reactiveCss}</style>
            <ReactiveRuntime />
            <header data-part="head">
                <h2>{title}</h2>
                <p data-part="sub">{subtitle}</p>
            </header>
            <select
                id={id}
                name={name}
                data-part="stars"
                aria-label={label}
                defaultValue={String(defaultValue)}
                onChange={(event) => onValueChange?.(Number(event.target.value))}
            >
                {/* Customizable select: five stars plus the chosen word. */}
                {hydrated && (
                    <button type="button">
                        <span data-part="row" aria-hidden="true">
                            {STARS.map((star) => (
                                <span key={star} data-part="pip" />
                            ))}
                        </span>
                        {createElement('selectedcontent')}
                    </button>
                )}
                <option value="0" data-none="">
                    <span data-part="word">{emptyLabel}</span>
                </option>
                {STARS.map((star) => (
                    <option key={star} value={String(star)}>
                        <span data-part="star" aria-hidden="true" />
                        <span data-part="word">{words[star - 1]}</span>
                    </option>
                ))}
            </select>
            <ol data-part="bars" aria-label={guestsLabel}>
                {[...STARS].reverse().map((star) => {
                    const count = distribution[star - 1] + (defaultValue === star ? 1 : 0);
                    return (
                        <li
                            key={star}
                            data-n={star}
                            style={
                                {
                                    '--stay-rating-count': distribution[star - 1],
                                    '--stay-rating-max': max,
                                } as CSSProperties
                            }
                        >
                            <span>{star}</span>
                            <i />
                            <span className="sr-only" data-part="bar-text">
                                {barLabel(count)}
                            </span>
                        </li>
                    );
                })}
            </ol>
            <p data-part="count" aria-live="polite">
                {countLabel(rated ? reviewCount + 1 : reviewCount, rated)}
            </p>
        </article>
    );
};
