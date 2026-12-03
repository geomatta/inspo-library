/**
 * Reactive CSS rules for the shop sign (runtime: `@reactivecss/core`, see ../_shared).
 * Kept in a string, not a .css file, so Next's CSS pipeline never sees `:on()` or `:when()`.
 *
 * State lives on the card (`[data-shop-sign]`). Everything inside reads it.
 *   --sign-say     the words, read once from data-text, then set on every keystroke
 *   --sign-empty   the text shown for empty words, read from data-empty
 *   --sign-face    the chosen lettering, read from data-face, then set on change
 *   --sign-tried   true after the first keystroke (hides the hint)
 *   --sign-clean   --sign-say without outer spaces (derived)
 */
export const reactiveCss = `
[data-shop-sign] {
    --sign-say: state(attr(data-text));
    --sign-empty: state(attr(data-empty));
    --sign-face: state(attr(data-face));
    --sign-tried: state(false);
    --sign-clean: trim(--sign-say);
}

[data-shop-sign] [data-part='line'] input:on(input) {
    --sign-say: set(event(value));
    --sign-tried: set(true);
}

[data-shop-sign] [data-part='faces']:on(change) {
    --sign-face: set(event(value));
}

[data-shop-sign]:when(--sign-clean != "") :is([data-part='say'], [data-part='sign']) {
    text: var(--sign-say);
}

[data-shop-sign]:when(--sign-clean == "") :is([data-part='say'], [data-part='sign']) {
    text: var(--sign-empty);
}

[data-shop-sign] [data-part='sign'] {
    --attr-data-face: var(--sign-face);
}

[data-shop-sign]:when(--sign-tried) [data-part='hint'] {
    opacity: 0;
}
`;
