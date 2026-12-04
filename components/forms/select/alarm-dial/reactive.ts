/**
 * Reactive CSS rules for the alarm dial (runtime: `@reactivecss/core`, see ../_shared).
 * Kept in a string, not a .css file, so Next's CSS pipeline never sees `:on()` or `:when()`.
 *
 * State lives on the card (`[data-alarm-dial]`). Everything inside reads it.
 *   --dial-h, --dial-m   the alarm time, read once from data-hour / data-minute, then set on change
 *   --dial-tried         true after the first use of the hour select (hides the hint)
 *   --dial-now           the real clock, refreshed every 10 s
 *   --dial-nh, --dial-nm clock hour and minute, derived from --dial-now
 */
export const reactiveCss = `
[data-alarm-dial] {
    --dial-h: state(attr(data-hour, 0));
    --dial-m: state(attr(data-minute, 0));
    --dial-tried: state(false);
    --dial-now: live(time(), 10s);
    --dial-nh: format(--dial-now, "H");
    --dial-nm: format(--dial-now, "m");
}

[data-alarm-dial] [data-part='hours']:on(change) {
    --dial-h: set(event(value-as-number));
    --dial-tried: set(true);
}

[data-alarm-dial] [data-part='hours']:on(pointerdown) {
    --dial-tried: set(true);
}

[data-alarm-dial] [data-part='hours']:on(keydown) {
    --dial-tried: set(true);
}

[data-alarm-dial] [data-part='mins']:on(change) {
    --dial-m: set(event(value-as-number));
}

[data-alarm-dial]:when(--dial-tried) [data-part='hint'] {
    opacity: 0;
}

[data-alarm-dial]:when(--dial-now > 0) [data-part='rings'] {
    opacity: 1;
}

[data-alarm-dial]:when(--dial-m >= --dial-nm) [data-part='rings-m'] {
    text: format(--dial-m - --dial-nm, "integer");
}

[data-alarm-dial]:when(--dial-m < --dial-nm) [data-part='rings-m'] {
    text: format(--dial-m - --dial-nm + 60, "integer");
}

[data-alarm-dial]:when(--dial-m >= --dial-nm and --dial-h >= --dial-nh) [data-part='rings-h'] {
    text: format(--dial-h - --dial-nh, "integer");
}

[data-alarm-dial]:when(--dial-m >= --dial-nm and --dial-h < --dial-nh) [data-part='rings-h'] {
    text: format(--dial-h - --dial-nh + 24, "integer");
}

[data-alarm-dial]:when(--dial-m < --dial-nm and --dial-h > --dial-nh) [data-part='rings-h'] {
    text: format(--dial-h - --dial-nh - 1, "integer");
}

[data-alarm-dial]:when(--dial-m < --dial-nm and --dial-h <= --dial-nh) [data-part='rings-h'] {
    text: format(--dial-h - --dial-nh + 23, "integer");
}

[data-alarm-dial]:when(--dial-h > --dial-nh or (--dial-h == --dial-nh and --dial-m >= --dial-nm)) [data-part='today'] {
    display: inline;
}

[data-alarm-dial]:when(not (--dial-h > --dial-nh or (--dial-h == --dial-nh and --dial-m >= --dial-nm))) [data-part='tomorrow'] {
    display: inline;
}

@media (prefers-reduced-motion: no-preference) {
    [data-alarm-dial]:changed(--dial-h) [data-part='rings'],
    [data-alarm-dial]:changed(--dial-m) [data-part='rings'] {
        animation: alarm-dial-rings-in 320ms cubic-bezier(0.2, 0.7, 0.3, 1);
    }
}
`;
