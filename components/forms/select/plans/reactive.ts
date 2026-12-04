/**
 * Reactive CSS rules for the Plans card (runtime: `@reactivecss/core`).
 * Kept in a TS string on purpose: Next's CSS pipeline can drop `:on()` and `:when()`.
 * Render it as `<style>{reactiveCss}</style>` next to `<ReactiveRuntime />`.
 * Do not minify: an empty rule can be meaningful to the runtime.
 */
export const reactiveCss = `
[data-plans] {
    --cur: state(attr(data-currency));
    --tried: state(false);
    --ready: state(true, bind(data-ready));
}

[data-plans] [data-part="select"]:on(change) {
    --cur: set(event(value));
    --tried: set(true);
}

[data-plans] [data-part="amount"] {
    --code: state(attr(data-code));
}

[data-plans] [data-part="amount"]:when(--code == --cur) {
    display: inline;
}

[data-plans]:changed(--cur) [data-part="price"] {
    animation: plans-settle var(--plans-settle-duration) cubic-bezier(0.2, 0.9, 0.3, 1) 1;
}

[data-plans]:changed(--cur) selectedcontent {
    animation: plans-hop var(--plans-hop-duration) cubic-bezier(0.2, 0.7, 0.3, 1) 1;
}

[data-plans]:when(--tried) [data-part="hint"] {
    opacity: 0;
    translate: 8px;
}
`;
