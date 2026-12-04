'use client';

import { createElement, useId, useMemo, useSyncExternalStore } from 'react';

import { ReactiveRuntime } from '../_shared/reactive-runtime';
import './order-summary.css';
import { createReactiveCss } from './reactive';

export type OrderLine = { name: string; price: number };

export type DeliveryOption = {
    label: string;
    /** Second line in the list, hidden in the closed control. */
    detail: string;
    /** Price of the option. It is also the option's `value`, so prices must be unique. */
    price: number;
    /**
     * Arrival note. `pattern` is a Reactive CSS date pattern (yyyy MM MMM MMMM d dd E EEE EEEE
     * H HH h hh m mm a, text in 'single quotes'). `days` is added to the visitor's date.
     */
    arrival: { pattern: string; days: number };
};

export type OrderSummaryLabels = {
    /** Accessible name of the select. */
    select: string;
    items: string;
    delivery: string;
    total: string;
    /** Shown instead of the delivery figure when the price is 0. */
    free: string;
};

export type OrderSummaryProps = {
    title: string;
    subtitle: string;
    lines: OrderLine[];
    options: DeliveryOption[];
    /** ISO 4217 currency code, for example `GBP`. */
    currency: string;
    labels: OrderSummaryLabels;
    /** BCP 47 locale for numbers and dates, for example `en-GB`. */
    locale?: string;
    /** Form field name of the select. */
    name?: string;
    /** Price of the option selected at first. Defaults to the first option. */
    defaultPrice?: number;
    onValueChange?: (option: DeliveryOption) => void;
};

const noopSubscribe = () => () => {};

export const OrderSummary = ({
    title,
    subtitle,
    lines,
    options,
    currency,
    labels,
    locale = 'en-GB',
    name,
    defaultPrice,
    onValueChange,
}: OrderSummaryProps) => {
    const hydrated = useSyncExternalStore(
        noopSubscribe,
        () => true,
        () => false,
    );
    const headingId = useId();

    const money = useMemo(() => {
        const nf = new Intl.NumberFormat(locale, { style: 'currency', currency });
        return (amount: number) => nf.format(amount);
    }, [locale, currency]);

    const first = options.find((o) => o.price === defaultPrice) ?? options[0];
    const items = lines.reduce((sum, line) => sum + line.price, 0);
    const shipping = first?.price ?? 0;

    const css = useMemo(
        () =>
            createReactiveCss({
                items,
                shipping,
                currency,
                free: labels.free,
                arrivals: options.map((o) => ({ price: o.price, ...o.arrival })),
            }),
        [items, shipping, currency, labels.free, options],
    );

    return (
        <article data-order-summary="" lang={locale} aria-labelledby={headingId}>
            <ReactiveRuntime />
            <style>{css}</style>
            <header data-part="head">
                <h2 id={headingId}>{title}</h2>
                <p data-part="sub">{subtitle}</p>
            </header>
            <ul data-part="lines">
                {lines.map((line) => (
                    <li key={line.name}>
                        <span>{line.name}</span>
                        <span>{money(line.price)}</span>
                    </li>
                ))}
            </ul>
            <select
                data-part="select"
                aria-label={labels.select}
                name={name}
                defaultValue={String(shipping)}
                onChange={(event) => {
                    const next = options.find((o) => String(o.price) === event.target.value);
                    if (next) onValueChange?.(next);
                }}
            >
                {/* Customizable select: the button mirrors the chosen option. */}
                {hydrated && <button type="button">{createElement('selectedcontent')}</button>}
                {options.map((o) => (
                    <option key={o.price} value={String(o.price)}>
                        <span data-part="txt">
                            {o.label}
                            <span data-part="sep"> - </span>
                            <span data-part="desc">{o.detail}</span>
                        </span>
                        <span data-part="sep"> - </span>
                        <span data-part="aside">{o.price === 0 ? labels.free : money(o.price)}</span>
                    </option>
                ))}
            </select>
            <dl data-part="sum">
                <dt>{labels.items}</dt>
                <dd>{money(items)}</dd>
                <dt>{labels.delivery}</dt>
                <dd data-figure="ship">{shipping === 0 ? labels.free : money(shipping)}</dd>
                <dt data-part="total">{labels.total}</dt>
                <dd data-part="total" data-figure="total">
                    {money(items + shipping)}
                </dd>
            </dl>
            <p data-part="eta" aria-live="polite">
                <span>{first?.detail}</span>
            </p>
        </article>
    );
};
