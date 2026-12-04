/**
 * Reactive CSS rules for Remind me (runtime: `@reactivecss/core`, see ../_shared).
 * Kept in a string, not a .css file, so Next's CSS pipeline never sees `:on()`, `:when()` or `:changed()`.
 *
 * State lives on the card (`[data-remind-me]`). Everything inside reads it.
 *   --rm-mins    the chosen minutes, read once from data-initial, set when the drum changes
 *   --rm-due     the reminder time (now + minutes), a datetime, refreshed every second
 *   --rm-tried   true after the first use of the drum (hides the hint)
 */
export const reactiveCss = `
[data-remind-me] {
    --rm-mins: state(attr(data-initial, 15));
    --rm-due: state(time());
    --rm-tried: state(false);
}

[data-remind-me]:on(every(1s, 20ms)) {
    --rm-due: set(time() + var(--rm-mins) * 60s);
}

[data-remind-me] [data-part='drum']:on(change) {
    --rm-mins: set(event(value-as-number));
    --rm-due: set(time() + event(value-as-number) * 60s);
    --rm-tried: set(true);
}

[data-remind-me] [data-part='drum']:on(pointerdown) {
    --rm-tried: set(true);
}

[data-remind-me] [data-part='drum']:on(keydown) {
    --rm-tried: set(true);
}

[data-remind-me] [data-part='at'] {
    text: format(--rm-due, "HH:mm");
}

[data-remind-me] [data-part='day'] {
    text: format(--rm-due, "EEEE d MMMM");
}

[data-remind-me]:changed(--rm-mins) [data-part='at'] {
    animation: remind-me-figure 320ms cubic-bezier(0.2, 0.7, 0.3, 1) 1;
}

[data-remind-me]:when(--rm-tried) [data-part='hint'] {
    opacity: 0;
    translate: 0 -6px;
}
`;
