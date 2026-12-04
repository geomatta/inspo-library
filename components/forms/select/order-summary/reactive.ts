/**
 * Reactive CSS rules of OrderSummary (runtime: `@reactivecss/core` 0.10.0).
 * Rendered as `<style>{createReactiveCss(...)}</style>`, never imported as a `.css` file,
 * because Next's CSS pipeline can reject `:on()` / `:when()` selectors. Do not minify it.
 *
 * State lives on the card (`--shipping`). The select is bound to it with `bind:`,
 * so a change of the select changes the state, and the state drives the text.
 */

export type ReactiveOrderInput = {
    /** Sum of the order lines. */
    items: number;
    /** Price of the option chosen at first. Option values are their prices. */
    shipping: number;
    /** ISO 4217 code for `format(..., "currency")`. */
    currency: string;
    /** Text of the delivery figure when the price is 0. */
    free: string;
    /** One entry per delivery option. */
    arrivals: { price: number; pattern: string; days: number }[];
};

const str = (value: string) => JSON.stringify(value);
const DAY = 86400;

export const createReactiveCss = ({ items, shipping, currency, free, arrivals }: ReactiveOrderInput) => {
    const computed = arrivals
        .map(
            (a, i) =>
                `    --arrive-${i}: format(--today + ${a.days * DAY}s, ${str(a.pattern)});`,
        )
        .join('\n');
    const notes = arrivals
        .map(
            (a, i) => `[data-order-summary]:when(--shipping == ${a.price}) [data-part='eta'] span {
    text: var(--arrive-${i});
}`,
        )
        .join('\n\n');

    return `
[data-order-summary] {
    --items: state(${items});
    --shipping: state(${shipping});
    --today: live(time(), 60s);
    --ship-text: format(--shipping, "currency", ${str(currency)});
    --total-text: format(--items + --shipping, "currency", ${str(currency)});
${computed}
}

[data-order-summary] select {
    bind: --shipping;
}

[data-order-summary] [data-figure='ship'] {
    text: var(--ship-text);
}

[data-order-summary] [data-figure='total'] {
    text: var(--total-text);
}

[data-order-summary]:when(--shipping == 0) [data-figure='ship'] {
    text: ${str(free)};
}

${notes}

[data-order-summary]:changed(--shipping) [data-figure] {
    animation: order-summary-figure-in var(--os-figure-duration) var(--os-ease);
}
`;
};
