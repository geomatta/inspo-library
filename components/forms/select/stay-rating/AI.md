# Stay rating: AI spec

## Anatomy

```
article[data-stay-rating]   (state --rating on this element)
  header[data-part=head]            h2 title + p[data-part=sub]
  select[data-part=stars]
    button > span[data-part=row](5 x span[data-part=pip]) + selectedcontent   (after hydration only)
    option[value=0][data-none] > span[data-part=word]
    option[value=1..5] > span[data-part=star] + span[data-part=word]
  ol[data-part=bars] > li[data-n][--stay-rating-count] (span n, i bar, span.sr-only[data-part=bar-text])   5 rows, 5 first
  p[data-part=count]
```

## Measured values (oklch, px)

- Card: padding 20, radius 20, bg `oklch(0.96 0.03 80)`, ink `oklch(0.26 0.04 60)`, font `400 15px/1.5 system-ui, -apple-system, 'Segoe UI'`, `color-scheme: dark`. Amber `oklch(80% 0.16 75)`.
- Head: margin-bottom 14. h2 `17px / 650`, letter-spacing -0.01em, margin 0. Sub 13px, opacity 0.6, margin `2px 0 0`.
- Trigger: flex, centre, gap 14, width 100%, padding `10px 14px`, border `1px oklch(0.26 0.04 60 / 0.14)`, radius 16, bg white. Font is inherited (15px, 400: the source's weight 650 loses to `font: inherit`). Focus-visible: `2px solid` amber, offset 2. Picker icon hidden.
- Pips: row flex gap 3; each 24px square, mask `star.svg`, bg `oklch(0.88 0.03 75)`, transition bg 200ms. Pips 1..n turn amber when rating = n.
- selectedcontent: opacity 0.75; its star is hidden; the word is visible at full inner opacity.
- Picker: `inline-size: 300px` with `min-inline-size: anchor-size(width)` (so it is as wide as the trigger), margin-block 8, padding `8px 10px 6px`, border 0, radius 22, bg `oklch(0.24 0.03 60)`, ink `oklch(0.92 0.02 75)`, shadow `oklch(0.15 0.04 60 / 0.35) 0 16px 36px`, `position-try-fallbacks: none`. Opacity 0 to 1 over 160ms; display and overlay 200ms allow-discrete; `@starting-style` opacity 0.
- Option: float left, grid, items centre, gap 2, width 20%, padding `2px 0`, no bg, font `10.5px / 600`, no outline, no checkmark. The empty option is `display: none`.
- Picker star: 34px, mask `star.svg`, bg `oklch(0.4 0.03 60)`; transition bg 120ms, scale 200ms `cubic-bezier(0.3, 1.6, 0.5, 1)`. Amber when the option is hovered or focused, when a later option is hovered or focused (`option:has(~ option:hover)`), or, with no hover, when the option is checked or precedes the checked one. Hover scale 1.2.
- Word: opacity 0, transition 150ms; hover or focus opacity 0.85.
- Open animation per option: `420ms cubic-bezier(0.3, 1.6, 0.5, 1) backwards`, delay `0.045s * (-3 + sibling-index())`, from `opacity 0, scale 0, rotate -40deg`.
- Bars: grid gap 4, margin-top 16, 12px. Row: columns `1.2em 1fr`, gap 8, centre. Number opacity 0.6, end aligned. Bar height 8, radius 4, bg `oklch(0.26 0.04 60 / 0.2)`, width `n / max * 100%` where `max = tallest bar + 1` (72 by default). Transition width 500ms `cubic-bezier(0.2, 0.7, 0.3, 1)`, bg 300ms. The chosen row gets +1 and an amber bar.
- Count: 12px, opacity 0.6, margin-top 10. Text "128 reviews"; rated: "129 reviews, yours included".

## Component and test data

- Component (`index.tsx`, `stay-rating.css`, `reactive.ts`): layout, look, picker, bars, rules. No demo content.
- Test data (`demo.tsx` only): title, subtitle, words, empty text, distribution, review count, sentences. Typed as `StayRatingProps`; `countLabel` and `barLabel` are functions so the component can write both the plain and the "yours included" text without knowing the language.

## Behaviour (Reactive CSS)

Install `@reactivecss/core` 0.10.0. `<ReactiveRuntime />` (from `_shared/reactive-runtime.tsx`) starts it once. `reactive.ts` builds the rules from the props; the component renders them in `<style>`. Not in a `.css` file, not minified.

| Rule | Reactive feature | Effect |
|---|---|---|
| `[data-stay-rating] { --rating: state(0) }` | `state()` on the card | the rating |
| `[data-part=stars]:on(change) { --rating: set(event(value-as-number)) }` | `:on()`, `set()`, `event()` | select writes the card state |
| `:when(--rating >= n) [data-part=pip]:nth-child(n) { background: amber }` (n = 1..5) | `:when()` | lit pips in the closed control |
| `:when(--rating == n) li[data-n=n] i { --stay-rating-n: base + 1; background: amber }` | `:when()` | chosen bar +1 and amber; base count is on the `li` as `--stay-rating-count` |
| `li[data-n=n] [data-part=bar-text] { content: when(--rating == n, ...) }` | `when()`, `content` | screen reader text of the bar |
| `[data-part=count] { content: when(--rating > 0, yours, plain) }` | `when()`, `content` | count line |
| `@media (forced-colors: active)` copies of the pip and bar rules | `:when()` | `Highlight` instead of amber |

Plain CSS: everything visual, bar width transition, picker, hover lighting, open animation. React: the `hydrated` flag, `onValueChange`, first text in server HTML (from `defaultValue`). Nothing re-renders on change. No controlled `value` prop.

## Hydration

Render `<button><selectedcontent/></button>` only after hydration (`useSyncExternalStore(() => () => {}, () => true, () => false)`). The browser fills `<selectedcontent>` with a clone of the chosen option before React runs. Server HTML is a plain native select.

## A11y contract

- `aria-label` on the select (default "Your rating"); pass `label` to change it. Each option text is the word ("Poor"), the star graphic is `aria-hidden`.
- Bars list has `aria-label`; each row has a `sr-only` count so the bar is not colour-or-width only.
- Count line is `aria-live="polite"`.
- Focus: trigger outline 2px amber; options show amber stars and the word on `:focus-visible` (keyboard parity with hover).
- Targets: trigger about 46px high; options 20% wide and about 56px high.
- Forced colors: borders `CanvasText`, stars `GrayText`, lit stars `Highlight`, words always visible.
- Reduced motion: transitions and star spin-in off.

## Mobile, SEO, GEO, optimization

- 375px: fluid width, picker as wide as the trigger. Touch: native picker, no hover dependence (the word also shows on focus).
- SEO/GEO: real text in the DOM (title, words, counts, bars); semantic `header`, `h2`, `ol`. No images.
- Optimization: no dependency; one small client island; one tiny SVG mask; the bar width transition is the only layout-affecting animation (as in the source), everything else uses `opacity`, `scale`, `rotate`.

## Edge cases

- `value` outside 0..5 shows no lit stars and the empty text.
- A distribution of zeros gives `max = 1`; bars are 0 wide.
- Very long titles wrap; the card has no fixed height.

## Do not change

- Do not move the rules from `reactive.ts` into a `.css` file or minify them. Do not render the button on the server. Do not write `::picker(select):popover-open`: use `select:open::picker(select)`. Keep base-select rules inside `@supports`. Keep `min-inline-size: anchor-size(width)` or the picker shrinks to 300px. Style parts through `data-part`, not invented class names. Use only valid Tailwind tokens for utility classes (`sr-only` is the only one used).

## Tokens

All `--stay-rating-*` in `meta.ts` and README. The CSS maps each to an internal `--sr-*` variable with the measured default.

## Extra-functionality variations (documented, not built)

- Half stars: add options `0.5` steps and a half-mask pip.
- Written review: reveal a textarea after choosing.
- Server-backed distribution: feed `distribution` and `reviewCount` from an API and post `onValueChange`.
- Rating per category (cleanliness, location): several instances sharing one card.
