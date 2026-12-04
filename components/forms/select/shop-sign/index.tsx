'use client';

import {
    createElement,
    useId,
    useRef,
    useSyncExternalStore,
    type CSSProperties,
} from 'react';

import { cn } from '@/styles/utils';

import { ReactiveRuntime } from '../_shared/reactive-runtime';
import '../_assets/fonts/fonts.css';
import './shop-sign.css';
import { reactiveCss } from './reactive';

/**
 * One lettering. The CSS has a font rule per `value` (see `[data-part='sign'][data-face]`
 * in shop-sign.css). A value without a rule falls back to the card font.
 */
export type ShopSignFace = { value: string; label: string };

export type ShopSignProps = {
    title: string;
    subtitle?: string;
    /** Label above the text input. */
    inputLabel: string;
    /** Initial words on the sign. */
    defaultText: string;
    /** Shown on the sign and in the picker when the input is empty. */
    emptyText: string;
    /** Letterings offered by the select. */
    faces: ShopSignFace[];
    /** Initial lettering (a `value` from `faces`). */
    defaultFace: string;
    /** Handwritten hint shown until the user types. Omit to hide it. */
    hintLabel?: string;
    /** Accessible name of the select. */
    faceLabel?: string;
    maxLength?: number;
    /** Name of the text input in a form. */
    textName?: string;
    /** Name of the lettering select in a form. */
    faceName?: string;
    onChange?: (state: { text: string; face: string }) => void;
    className?: string;
};

const noopSubscribe = () => () => {};

export const ShopSign = ({
    title,
    subtitle,
    inputLabel,
    defaultText,
    emptyText,
    faces,
    defaultFace,
    hintLabel,
    faceLabel = 'Typeface',
    maxLength = 40,
    textName,
    faceName,
    onChange,
    className,
}: ShopSignProps) => {
    // The browser fills <selectedcontent> with a clone of the chosen option
    // before React hydrates, so the button renders after hydration only.
    const hydrated = useSyncExternalStore(
        noopSubscribe,
        () => true,
        () => false,
    );
    const titleId = useId();
    const inputId = useId();
    const inputRef = useRef<HTMLInputElement>(null);
    const faceRef = useRef<HTMLSelectElement>(null);

    // First paint. After that Reactive CSS rewrites every .say and .sign from the input.
    const shown = defaultText.trim() === '' ? emptyText : defaultText;

    const handleChange = () =>
        onChange?.({ text: inputRef.current?.value ?? '', face: faceRef.current?.value ?? '' });

    return (
        <article
            data-shop-sign=""
            data-text={defaultText}
            data-empty={emptyText}
            data-face={defaultFace}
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
            <label data-part="line" htmlFor={inputId}>
                <span>{inputLabel}</span>
                <input
                    ref={inputRef}
                    id={inputId}
                    type="text"
                    name={textName}
                    defaultValue={defaultText}
                    maxLength={maxLength}
                    autoComplete="off"
                />
            </label>
            {hintLabel ? (
                <p data-part="hint" aria-hidden="true">
                    <span data-part="hint-label">{hintLabel}</span>
                    {/* Same drawing as assets/hint-arrow.svg, inline so it takes currentColor. */}
                    <svg viewBox="0 0 50 100">
                        <path d="M2 98 C 1 60, 18 24, 48 3 M33 5 L49 2 L45 19" />
                    </svg>
                </p>
            ) : null}
            <select
                ref={faceRef}
                data-part="faces"
                aria-label={faceLabel}
                name={faceName}
                defaultValue={defaultFace}
            >
                {hydrated && <button type="button">{createElement('selectedcontent')}</button>}
                {faces.map((item, index) => (
                    <option
                        key={item.value}
                        value={item.value}
                        style={{ '--shop-sign-i': index } as CSSProperties}
                    >
                        <span data-part="fname">{item.label}</span>{' '}
                        <span data-part="say" data-face={item.value}>
                            {shown}
                        </span>
                    </option>
                ))}
            </select>
            <p data-part="sign" data-face={defaultFace}>
                {shown}
            </p>
        </article>
    );
};
