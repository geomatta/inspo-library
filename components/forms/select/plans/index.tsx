'use client';

import {
    createElement,
    useId,
    useSyncExternalStore,
    type CSSProperties,
} from 'react';

import '../_assets/fonts/fonts.css';
import { ReactiveRuntime } from '../_shared/reactive-runtime';
import './plans.css';
import { reactiveCss } from './reactive';

export type PlansCurrency = {
    /** Option value and key of `PlansTier.prices`, e.g. `'EUR'`. */
    code: string;
    /** Short mark shown in the round badge. */
    symbol: string;
    name: string;
};

export type PlansTier = {
    name: string;
    seats: string;
    /** Highlighted (dark) row. */
    featured?: boolean;
    /** Ready-made price text per currency code. */
    prices: Record<string, string>;
};

export type PlansProps = {
    title: string;
    subtitle: string;
    note: string;
    /** Handwritten hint next to the select. Hidden after the first change. */
    hint: string;
    /** Accessible name of the select. */
    currencyLabel: string;
    currencies: PlansCurrency[];
    tiers: PlansTier[];
    /** Currency code selected at first. Defaults to the first currency. */
    defaultValue?: string;
    onValueChange?: (code: string) => void;
    /** Form field name for the currency select. */
    name?: string;
    className?: string;
    style?: CSSProperties;
};

const noopSubscribe = () => () => {};

export const Plans = ({
    title,
    subtitle,
    note,
    hint,
    currencyLabel,
    currencies,
    tiers,
    defaultValue,
    onValueChange,
    name,
    className,
    style,
}: PlansProps) => {
    const headingId = useId();
    const initial = defaultValue ?? currencies[0]?.code ?? '';

    // Browsers fill <selectedcontent> before React hydrates: render the button
    // after hydration only. Server HTML is a plain native select.
    const hydrated = useSyncExternalStore(
        noopSubscribe,
        () => true,
        () => false,
    );

    return (
        <article
            data-plans=""
            data-currency={initial}
            lang="en"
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
                <select
                    data-part="select"
                    name={name}
                    aria-label={currencyLabel}
                    defaultValue={initial}
                    onChange={(event) => onValueChange?.(event.target.value)}
                >
                    {/* Customizable select: the button mirrors the chosen option. */}
                    {hydrated && <button type="button">{createElement('selectedcontent')}</button>}
                    {currencies.map((currency, index) => (
                        <option
                            key={currency.code}
                            value={currency.code}
                            style={{ '--i': index } as CSSProperties}
                        >
                            <span data-part="ico" aria-hidden="true">
                                {currency.symbol}
                            </span>
                            <span data-part="txt">
                                <span data-part="name">{currency.name}</span>
                                <span data-part="sep"> </span>
                                <span data-part="desc">{currency.code}</span>
                            </span>
                        </option>
                    ))}
                </select>
                <p data-part="hint" aria-hidden="true">
                    <span data-part="hint-label">{hint}</span>
                    <svg viewBox="0 0 50 100">
                        <path d="M2 98 C 1 60, 18 24, 48 3 M33 5 L49 2 L45 19" />
                    </svg>
                </p>
            </header>
            <ul data-part="tiers" aria-live="polite">
                {tiers.map((tier) => (
                    <li key={tier.name} data-part="tier" data-best={tier.featured ? '' : undefined}>
                        <b>{tier.name}</b>
                        <span data-part="seat">{tier.seats}</span>
                        <span data-part="price">
                            {currencies.map((currency) => (
                                <span
                                    key={currency.code}
                                    data-part="amount"
                                    data-code={currency.code}
                                    data-default={currency.code === initial ? '' : undefined}
                                >
                                    {tier.prices[currency.code]}
                                </span>
                            ))}
                        </span>
                    </li>
                ))}
            </ul>
            <p data-part="note">{note}</p>
        </article>
    );
};
