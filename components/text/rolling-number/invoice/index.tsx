'use client';

import { useId, useLayoutEffect, useRef, useState, type CSSProperties, type ReactElement } from 'react';
import { RollingNumber } from '@kitlangton/rolling-number/react';
import '@kitlangton/rolling-number/styles.css';
import './invoice.css';
import { cn } from '@/styles/utils';
import { springEasing } from '../_shared/spring';

/**
 * Invoice: a card with a document line, a total that rolls and a currency switch.
 * The rolling is done by `@kitlangton/rolling-number`. This wrapper adds the layout
 * and a segmented control with one sliding pill. All copy and numbers come in as props.
 *
 * Own CSS variables (all optional):
 *   --invoice-total-size      font size of the total, default 1.875rem
 *   --invoice-segment-height  height of one currency button, default 2.75rem (44 px)
 *   --invoice-duration        pill slide time, default 500ms
 */

export type InvoiceProps = {
    /** Card heading. */
    heading: string;
    /** Document name, for example an invoice number. */
    title: string;
    /** Second line under the title. */
    description: string;
    /** Label above the total. */
    totalLabel: string;
    /** The amount that rolls. */
    amount: number;
    /** ISO 4217 codes shown in the switch. */
    currencies: readonly string[];
    /** Code selected first. Defaults to the first of `currencies`. */
    defaultCurrency?: string;
    /** Accessible name of the currency group. */
    switchLabel: string;
    /** BCP 47 locale for the number format. */
    locales?: string;
    /** Roll time in ms. Default 500. */
    duration?: number;
    /** Opt-in vertical blur on the wheels. Default true, as in the source. */
    motionBlur?: boolean;
    /** Heading element. Default h2. */
    headingAs?: 'h2' | 'h3' | 'h4';
    onCurrencyChange?: (code: string) => void;
    className?: string;
};

function DocumentIcon(): ReactElement {
    return (
        <svg
            viewBox="0 0 96 112"
            aria-hidden="true"
            className="h-9 w-[1.875rem] flex-none text-muted"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M20 9h39l20 20v72H20Z" />
            <path d="M59 9v20h20" />
            <path d="M34 50h28M34 62h28M34 74h18" />
        </svg>
    );
}

type SegmentedProps = {
    options: readonly string[];
    value: string;
    label: string;
    onChange: (value: string, animated: boolean) => void;
};

/** One pill slides under the pressed button. It is placed by layout, moved by a CSS transition. */
function Segmented({ options, value, label, onChange }: SegmentedProps): ReactElement {
    const group = useRef<HTMLDivElement>(null);
    const pill = useRef<HTMLSpanElement>(null);

    useLayoutEffect(() => {
        const target = group.current?.querySelector<HTMLElement>('button[aria-pressed="true"]');
        const el = pill.current;
        if (!target || !el) return;
        el.style.transform = `translateX(${target.offsetLeft}px)`;
        el.style.width = `${target.offsetWidth}px`;
        // Enable the transition after the first placement so mount does not slide.
        const frame = requestAnimationFrame(() => el.setAttribute('data-live', ''));
        return () => cancelAnimationFrame(frame);
    }, [value, options]);

    return (
        <div
            ref={group}
            role="group"
            aria-label={label}
            className="relative flex gap-0.5 rounded-card bg-surface p-[0.1875rem]"
        >
            <span
                ref={pill}
                aria-hidden="true"
                data-invoice-pill=""
                className="absolute bottom-[0.1875rem] left-0 top-[0.1875rem] w-0 rounded-control bg-surface-raised"
            />
            {options.map((option) => (
                <button
                    key={option}
                    type="button"
                    aria-pressed={value === option}
                    onClick={(event) => onChange(option, event.detail > 0)}
                    className={cn(
                        'relative min-w-11 rounded-control px-2 font-mono text-xs',
                        'min-h-[var(--invoice-segment-height,2.75rem)]',
                        'transition-colors duration-[calc(var(--invoice-duration,500ms)*0.5)] ease-[var(--invoice-ease,ease-out)] motion-reduce:transition-none',
                        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
                        value === option ? 'text-foreground' : 'text-muted hover:text-foreground',
                    )}
                >
                    {option}
                </button>
            ))}
        </div>
    );
}

export function Invoice({
    heading,
    title,
    description,
    totalLabel,
    amount,
    currencies,
    defaultCurrency,
    switchLabel,
    locales,
    duration = 500,
    motionBlur = true,
    headingAs: Heading = 'h2',
    onCurrencyChange,
    className,
}: InvoiceProps): ReactElement {
    const id = useId();
    const [state, setState] = useState({ code: defaultCurrency ?? currencies[0] ?? 'USD', animated: true });
    const style = {
        '--invoice-duration': `${duration}ms`,
        '--invoice-ease': springEasing(duration),
    } as CSSProperties;

    return (
        <article
            id={`invoice-${id}`}
            aria-labelledby={`invoice-${id}-h`}
            style={style}
            className={cn('flex min-w-0 flex-col gap-3 text-foreground', className)}
        >
            <Heading id={`invoice-${id}-h`} className="text-xs text-muted">
                {heading}
            </Heading>
            <div className="flex items-center gap-2.5">
                <DocumentIcon />
                <div className="flex flex-col gap-1.5">
                    <strong className="text-sm font-medium">{title}</strong>
                    <span className="text-xs text-muted">{description}</span>
                </div>
            </div>
            <div className="flex items-baseline justify-between gap-3.5">
                <span className="text-xs text-muted">{totalLabel}</span>
                <div className="max-w-full text-[length:var(--invoice-total-size,1.875rem)] font-regular leading-[1.25] tracking-[-0.055em] tabular-nums">
                    <RollingNumber
                        value={amount}
                        locales={locales}
                        format={{ style: 'currency', currency: state.code }}
                        duration={duration}
                        motionBlur={motionBlur}
                        animated={state.animated}
                    />
                </div>
            </div>
            <div className="self-start">
                <Segmented
                    options={currencies}
                    value={state.code}
                    label={switchLabel}
                    onChange={(code, animated) => {
                        setState({ code, animated });
                        onCurrencyChange?.(code);
                    }}
                />
            </div>
        </article>
    );
}
