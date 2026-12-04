/**
 * Reactive CSS rules for the Profile colour card (runtime: `@reactivecss/core`).
 * Kept in a TS string on purpose: Next's CSS pipeline can drop `:on()` and `:when()`.
 * Render it as `<style>{buildReactiveCss(hues)}</style>` next to `<ReactiveRuntime />`.
 * Do not minify: an empty rule can be meaningful to the runtime.
 */
export const buildReactiveCss = (hues: number[]) => `
[data-profile-colour] {
    --hue: state(attr(data-hue, 180));
    --tried: state(false);
    --rolls: state(0);
}

[data-profile-colour] [data-part="select"] {
    bind: --hue;
}

[data-profile-colour] [data-part="select"]:on(change) {
    --tried: set(true);
}

[data-profile-colour] [data-part="roll"]:on(click) {
    --hue: set(pick(${hues.join(', ')}));
    --tried: set(true);
    --rolls: increment(1);
}

[data-profile-colour]:changed(--hue) selectedcontent {
    animation: profile-colour-hop var(--profile-colour-hop-duration) cubic-bezier(0.2, 0.7, 0.3, 1) 1;
}

[data-profile-colour]:changed(--rolls) [data-part="roll"] svg {
    animation: profile-colour-roll var(--profile-colour-roll-duration) cubic-bezier(0.3, 1.3, 0.5, 1) 1;
}

[data-profile-colour]:when(--tried) [data-part="hint"] {
    opacity: 0;
    translate: 0 -8px;
}
`;
