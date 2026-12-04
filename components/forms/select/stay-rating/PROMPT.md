# Prompt: five-star rating select card (React 19, Tailwind 4, Chromium customizable select)

Build a React component `StayRating`: a review card whose rating field is a real `<select>` styled with the customizable select (`appearance: base-select`). Own CSS custom properties; see Dependencies below.

## Look (exact)

Font: `system-ui, -apple-system, 'Segoe UI', sans-serif`, base `400 15px/1.5`. Amber = `oklch(80% 0.16 75)`.

- Card width about 444px. Padding 20, radius 20, bg `oklch(0.96 0.03 80)`, ink `oklch(0.26 0.04 60)`, `color-scheme: dark`.
- Head (margin-bottom 14): h2 "How was your stay?" 17px, weight 650, letter-spacing -0.01em, margin 0; sub "Harbour Rooms, 3 nights" 13px, opacity 0.6, margin `2px 0 0`.
- Trigger (the select): flex, centre, gap 14, width 100%, padding `10px 14px`, border `1px solid oklch(0.26 0.04 60 / 0.14)`, radius 16, bg white, font inherited (15px, 400). Contents: a row of five stars (each 24px, gap 3, star-shaped mask, colour `oklch(0.88 0.03 75)`, colour transition 200ms) and then the chosen text "Tap to rate" at opacity 0.75. No picker icon. Focus-visible: `2px solid` amber, offset 2. When rating = n, stars 1..n are amber.
- Picker (`::picker(select)`): width 300 but at least the trigger width (`min-inline-size: anchor-size(width)`), margin-block 8, padding `8px 10px 6px`, no border, radius 22, bg `oklch(0.24 0.03 60)`, text `oklch(0.92 0.02 75)`, shadow `oklch(0.15 0.04 60 / 0.35) 0 16px 36px`, `position-try-fallbacks: none`. Opacity 0 to 1 over 160ms; display and overlay transitions 200ms allow-discrete; add `@starting-style` with opacity 0.
- Options: the empty option "Tap to rate" is hidden in the picker; options 1 to 5 float left, 20% wide, grid with centred items and gap 2, padding `2px 0`, no bg, font `10.5px / 600`, no outline, no checkmark. Each has a 34px star (same mask, colour `oklch(0.4 0.03 60)`, transition bg 120ms and scale 200ms `cubic-bezier(0.3, 1.6, 0.5, 1)`) and a word below ("Poor", "Fair", "Good", "Great", "Loved it") at opacity 0, transition 150ms.
- Picker hover/focus: the option under the pointer and all options before it turn amber; the hovered star scales to 1.2; the hovered word fades to opacity 0.85. With no hover, options up to and including the chosen one are amber. Use `:has()`: `option:has(~ option:hover)` for earlier options, `select:not(:has(option:hover)) option:is(:checked, :has(~ option:checked))` for the resting state.
- Opening animation: each option `420ms cubic-bezier(0.3, 1.6, 0.5, 1)`, fill backwards, delay `calc(0.045s * (-3 + sibling-index()))`, from `opacity: 0; scale: 0; rotate: -40deg`.
- Bars (margin-top 16, grid, gap 4, 12px): five rows 5 down to 1. Row: grid `1.2em 1fr`, gap 8, centre; number right-aligned at opacity 0.6; bar 8px high, radius 4, bg `oklch(0.26 0.04 60 / 0.2)`, width `count / 72 * 100%`, transition width 500ms `cubic-bezier(0.2, 0.7, 0.3, 1)` and bg 300ms. Counts: 5 stars 71, 4 stars 38, 3 stars 12, 2 stars 5, 1 star 2.
- Count line: 12px, opacity 0.6, margin-top 10: "128 reviews".

## Dependencies

`react` and `@reactivecss/core` 0.10.0 (MIT, `pnpm add @reactivecss/core`). No other animation or select library.

## Component vs test data

The component is layout, look, picker and behaviour. The content is props: `title`, `subtitle`, `label`, `words` (5), `emptyLabel`, `distribution` (5 numbers), `reviewCount`, `guestsLabel`, `countLabel(total, yours)`, `barLabel(count)`, `defaultValue?`, `name?`, `id?`, `onValueChange?`, `className?`, `style?`. The demo passes: "How was your stay?", "Harbour Rooms, 3 nights", "Your rating", Poor Fair Good Great "Loved it", "Tap to rate", `[2, 5, 12, 38, 71]`, 128, "Other guests", `countLabel` = "<n> reviews" or "<n> reviews, yours included", `barLabel` = "<n> reviews".

## Behaviour (Reactive CSS, no React state)

Add a client component `ReactiveRuntime`: `useEffect(() => { void import('@reactivecss/core').then((m) => m.start()); }, [])`, guarded so it starts once. Render it in the card next to `<style>{reactiveCss}</style>`. Put the rules in a TS string (not a `.css` import; do not minify). Each `li` has inline `--stay-rating-count` (its base count) and `--stay-rating-max`; the bar width is `calc(var(--stay-rating-n, var(--stay-rating-count)) / var(--stay-rating-max) * 100%)`. Build the string from the props (repeat n = 1..5):

```css
[data-stay-rating] { --rating: state(0); }
[data-stay-rating] [data-part='stars']:on(change) { --rating: set(event(value-as-number)); }
[data-stay-rating]:when(--rating >= n) [data-part='pip']:nth-child(n) { background: var(--sr-amber); }
[data-stay-rating]:when(--rating == n) [data-part='bars'] li[data-n='n'] i { --stay-rating-n: <count n + 1>; background: var(--sr-amber); }
[data-stay-rating] [data-part='bars'] li[data-n='n'] [data-part='bar-text'] { content: when(--rating == n, "<barLabel(count + 1)>", "<barLabel(count)>"); }
[data-stay-rating] [data-part='count'] { content: when(--rating > 0, "<countLabel(reviewCount + 1, true)>", "<countLabel(reviewCount, false)>"); }
@media (forced-colors: active) { /* same pip and bar :when rules with background: Highlight */ }
```

The select is uncontrolled (`defaultValue`, string of 0..5). Server HTML renders the text for the first rating. Choosing n stars: bar n gets +1 and turns amber, the count line shows the "yours" text, pips 1..n turn amber, the trigger shows the word. Choosing the empty option resets all.

## Structure and gotchas

- `<select aria-label="Your rating">` with `<button><span row aria-hidden>5 pips</span><selectedcontent/></button>` first, then `<option value="0">` (the empty text) and options 1 to 5 containing `<span star aria-hidden/><span word/>`.
- Render the button after hydration only: `useSyncExternalStore(() => () => {}, () => true, () => false)`, because the browser fills `<selectedcontent>` before React hydrates.
- Hide the star graphic inside `selectedcontent` (`display: none`). The word is only transparent inside `option`, not in `selectedcontent`.
- All base-select rules inside `@supports (appearance: base-select)`; outside it a plain native select. Write `select:open::picker(select)`, never `:popover-open`.
- Style via `data-part` attributes (the lint rule rejects unknown class names); every tunable value is a `--stay-rating-*` variable with the default above. Bars: each row gets a `sr-only` count.

## Tokens (defaults above)

`--stay-rating-bg --stay-rating-ink --stay-rating-amber --stay-rating-radius --stay-rating-font --stay-rating-field-bg --stay-rating-field-border --stay-rating-field-radius --stay-rating-star-off --stay-rating-bar --stay-rating-picker-bg --stay-rating-picker-ink --stay-rating-picker-radius --stay-rating-picker-shadow --stay-rating-star-dim --stay-rating-ease --stay-rating-pop-ease`

## Assets

- `components/forms/select/stay-rating/assets/star.svg`: 24x24 viewBox, one path (`m12 2.8 2.8 5.8 6.3.8-4.6 4.4 1.2 6.3L12 17.1l-5.7 3 1.2-6.3-4.6-4.4 6.3-.8Z`), no fill attribute. Use it as a CSS mask on spans (`mask: url('./assets/star.svg') center / contain no-repeat`) so the colour is the element background. No fonts.

## Support and a11y

Chromium (135+) shows the custom look; other browsers get a styled native select. WCAG 2.2 AA: accessible name, words as option text, aria-live count, `sr-only` bar counts, visible focus (amber outline, words on focus), reduced motion (no transitions, no spin-in), forced colors (`Highlight` for lit stars, `GrayText` for unlit).

## Verify

1. Closed card matches the reference screenshot (five pale stars, "Tap to rate").
2. Open: dark pill, five dim stars, no words until hover.
3. Hover star 3: stars 1 to 3 amber, star 3 scaled, "Good" visible.
4. Choose 4: trigger shows four amber stars and "Great"; the 4-star bar is amber at 39; count reads "129 reviews, yours included".
5. Keyboard: Tab, Space opens, arrows move (words appear), Enter picks, Escape closes.
6. Reopen: stars up to the chosen one are amber.
7. 375px viewport: no overflow, picker as wide as the trigger.
8. `prefers-reduced-motion`: no spin-in or transitions.
9. Forced colors readable; Firefox/Safari native select, no errors.
