'use client';

import { createElement, useMemo, useSyncExternalStore, type CSSProperties } from 'react';

import '../_assets/fonts/fonts.css';
import { ReactiveRuntime } from '../_shared/reactive-runtime';
import './wallpaper.css';
import { createReactiveCss, type WallpaperArt } from './reactive';

export type { WallpaperArt };

export type WallpaperCover = { value: string; label: string; art: WallpaperArt };

export type WallpaperProps = {
    title: string;
    subtitle: string;
    covers: WallpaperCover[];
    /** Handwritten hint. It fades after the first change. */
    hint: string;
    /** Accessible name of the select. */
    label: string;
    /** BCP 47 locale of the lock screen clock, for example `en-GB`. Sets `lang` on the card. */
    locale?: string;
    /** Reactive CSS date pattern of the time. Default `HH:mm`. */
    timePattern?: string;
    /** Reactive CSS date pattern of the date. Default `EEEE d MMMM`. */
    datePattern?: string;
    name?: string;
    /** Value selected at first. Defaults to the first cover. */
    defaultValue?: string;
    onValueChange?: (cover: WallpaperCover) => void;
};

// Same path as assets/hint-arrow.svg (inline so it can use currentColor).
const ARROW_PATH = 'M2 98 C 1 60, 18 24, 48 3 M33 5 L49 2 L45 19';

const artStyle = (art: WallpaperArt) => {
    const style: Record<string, string> = {};
    for (const [key, val] of Object.entries(art)) style[`--wallpaper-${key}`] = val;
    return style as CSSProperties;
};

const noopSubscribe = () => () => {};

export const Wallpaper = ({
    title,
    subtitle,
    covers,
    hint,
    label,
    locale = 'en-GB',
    timePattern = 'HH:mm',
    datePattern = 'EEEE d MMMM',
    name,
    defaultValue,
    onValueChange,
}: WallpaperProps) => {
    const hydrated = useSyncExternalStore(
        noopSubscribe,
        () => true,
        () => false,
    );
    const cover = covers.find((c) => c.value === defaultValue) ?? covers[0];

    const css = useMemo(
        () =>
            createReactiveCss({
                initial: cover?.value ?? '',
                covers,
                timePattern,
                datePattern,
            }),
        [cover?.value, covers, timePattern, datePattern],
    );

    if (!cover) return null;

    return (
        <article data-wallpaper="" lang={locale}>
            <ReactiveRuntime />
            <style>{css}</style>
            <div data-part="lock" aria-hidden="true">
                {/* The runtime writes the visitor's clock into both lines. */}
                <p data-part="time">--:--</p>
                <p data-part="date" />
            </div>
            <div data-part="side">
                <header data-part="head">
                    <h2>{title}</h2>
                    <p data-part="sub">{subtitle}</p>
                </header>
                <select
                    data-part="cover"
                    aria-label={label}
                    name={name}
                    defaultValue={cover.value}
                    onChange={(event) => {
                        const next = covers.find((c) => c.value === event.target.value);
                        if (next) onValueChange?.(next);
                    }}
                >
                    {/* Customizable select: the button mirrors the chosen option. */}
                    {hydrated && <button type="button">{createElement('selectedcontent')}</button>}
                    {covers.map((c) => (
                        <option key={c.value} value={c.value}>
                            <i data-part="art" style={artStyle(c.art)} />
                            <span>{c.label}</span>
                        </option>
                    ))}
                </select>
                <p data-part="hint" aria-hidden="true">
                    <span data-part="hint-label">{hint}</span>
                    <svg viewBox="0 0 50 100">
                        <path d={ARROW_PATH} vectorEffect="non-scaling-stroke" />
                    </svg>
                </p>
            </div>
        </article>
    );
};
