/**
 * Reactive CSS rules for Sketch tools (runtime: `@reactivecss/core`, see ../_shared).
 * Kept in a string, not a .css file, so Next's CSS pipeline never sees `:on()` or `:changed()`.
 *
 * State lives on the card (`[data-sketch-tools]`). Everything inside reads it.
 *   --sk-tool   the chosen tool id, read once from data-initial, set when the select changes
 * The stroke's data-tool attribute is written from the state, so the per-tool look
 * (generated from the `tools` prop) follows it. A change redraws the line.
 */
export const reactiveCss = `
[data-sketch-tools] {
    --sk-tool: state(attr(data-initial, ""));
}

[data-sketch-tools] [data-part='fan']:on(change) {
    --sk-tool: set(event(value));
}

[data-sketch-tools] [data-part='stroke'] {
    --attr-data-tool: var(--sk-tool);
}

[data-sketch-tools]:changed(--sk-tool) [data-part='stroke'] {
    animation: sketch-tools-draw 700ms cubic-bezier(0.6, 0, 0.3, 1) 1;
}
`;
