# AI spec: ShopSign

Files: `index.tsx`, `reactive.ts`, (client), `shop-sign.css`, `demo.tsx`, `meta.ts`, `assets/hint-arrow.svg`, `assets/check.svg`. Fonts from `../_assets/fonts/fonts.css`.

## Anatomy

```
article[data-shop-sign]              cream card
  header[data-part=head]             h2 + p[data-part=sub]
  label[data-part=line]              span (uppercase caption) + input[type=text]
  p[data-part=hint]                  "type your own" + arrow svg (aria-hidden)
  select[data-part=faces]            base-select
    button > selectedcontent         (after hydration)
    option x6                        span[fname] + span[say][data-face]
  p[data-part=sign][data-face]       chalkboard sign
```

## Measured values

Card: padding 20, radius 20, bg `oklch(0.97 0.02 85)`, color `oklch(0.24 0.02 60)`, font 400 15px/1.5 system-ui, shadow `oklch(0 0 0/.05) 0 1px 2px, oklch(.3 .03 60/.1) 0 14px 34px`. h2 17px/650/-0.01em; sub 13px opacity .65; head margin-bottom 12.

Input line: grid gap 4, margin-bottom 10, 12px/600; caption 11px uppercase letter-spacing .04em opacity .6; input padding 10px 12px (min height 44), border 1px `oklch(0.24 0.02 60/.2)`, radius 10, bg white, font 400 16px/1.2 system-ui, focus-visible outline 2px `oklch(0.45 0.1 160)` offset 1. `maxlength` 40.

Closed select: flex, centred, width 100%, padding 8px 12px (min height 44), border 1px `oklch(0.24 0.02 60/.2)`, radius 12, bg white; hover border `/.4`; focus-visible outline 2px green offset 2; picker icon "▾" margin-inline-start auto opacity .6. selectedcontent: flex, baseline, gap 10, min-width 0, flex 1; `fname` 12px/600 opacity .6 no-shrink; `say` 18px, nowrap, ellipsis.

Picker: width `anchor-size(width)`, margin-block 8, padding 6, border 1px `oklch(0.24 0.02 60/.12)`, radius 14, bg white, color card fg, shadow `oklch(0.15 0.02 60/.2) 0 18px 40px`. No open transition on the picker itself. Option: relative, grid, gap 2, padding 8px 44px 8px 14px, radius 10, transparent, bg transition 120ms; `fname` 600 10.5px/1 system-ui, uppercase, letter-spacing .08em, opacity .5; `say` 24px/1.2, nowrap, ellipsis. Hover/focus-visible bg `oklch(0.24 0.02 60/.05)`; checked bg `oklch(0.45 0.1 160/.08)` with `::after` 20px circle at `inset-inline-end: 14px; inset-block-start: calc(50% - 10px)`, background `url(assets/check.svg) center/100% auto no-repeat` over `oklch(0.45 0.1 160)`. Entrance while open: `line-in 320ms cubic-bezier(0.2,0.9,0.3,1) backwards`, delay `0.04s * index`, from opacity 0 and translateX(-14px).

Lettering rules (`data-face`): fraunces `Fraunces, Georgia, serif`; bricolage `'Bricolage Grotesque'` weight 750; instrument `'Instrument Serif', Georgia, serif` italic; unbounded `Unbounded` letter-spacing -0.01em; caveat `Caveat, cursive`; dmmono `'DM Mono', ui-monospace, monospace` letter-spacing -0.02em. Applied to picker `say`, closed `say` and the sign.

Sign: grid, centred, min height 104, margin-top 14, padding 14px 18px, border 6px solid `oklch(0.36 0.05 60)`, radius 8, bg `oklch(0.27 0.035 160)`, color `oklch(0.93 0.06 90)`, font-size `clamp(26px, 4.2vw, 36px)`, line-height 1.1, centred, `overflow-wrap: anywhere`, inset shadow `oklch(0 0 0/.35) 0 0 30px`.

Hint: absolute, `inset: 68px 20px auto auto`, z 2, Gochi Hand `clamp(21px,3.2vmin,26px)`/1, color `oklch(0.5 0.03 60)`, label rotate -4deg; svg `inset: calc(100% + 2px) auto auto -16px` (under 480px viewport: inline-start 6px), height 22, rotate 200deg, stroke 2.2, bob 2.4s (translate 0 -4px). Fades (opacity 0, 500ms) after the first edit of the input.

## Component and test data

Component: layout, picker, chalkboard, tokens, behaviour. Test data: title, subtitle, input label, default words, empty text, hint text, the face list. They arrive as props (see README); `index.tsx` has no sample content.

## Reactive CSS (reactive.ts, runtime `@reactivecss/core@0.10.0`)

Rules are a TS string rendered as `<style>` next to `<ReactiveRuntime />`. State sits on `[data-shop-sign]`.

| Piece | Reactive feature |
| --- | --- |
| `--sign-say` the words | `state(attr(data-text))`, set by `input:on(input)` with `event(value)` |
| `--sign-empty` | `state(attr(data-empty))` |
| `--sign-clean` | `trim(--sign-say)` (derived state) |
| words in sign and every picker row | `:when(--sign-clean != "") :is(say, sign) { text: var(--sign-say) }`; `== ""` shows `var(--sign-empty)` |
| `--sign-face` | `state(attr(data-face))`, set by select `:on(change)`; `.sign { --attr-data-face: var(--sign-face) }` writes the attribute the font rules use |
| `--sign-tried` | `state(false)`, set on first input; `:when(--sign-tried)` hides the hint |

Plain CSS: card, picker, chalkboard, six font rules, row animation.
Still React: the `<button><selectedcontent>` hydration switch and the `onChange` callback (reads input and select by refs). The input and select are uncontrolled.

## A11y contract

Visible `<label>` for the input; select has `aria-label="Typeface"`; article labelled by h2; hint aria-hidden. Option accessible text = "Name words" (both spans). The sign is a plain paragraph with the same text (real text in the DOM). Focus rings 2px green. Check mark is decorative (selection is exposed by the select). Forced-colors: checked row Highlight. Reduced motion: no row entrance, no hint bob. Input and select are at least 44px tall.

## SEO / GEO / optimisation

Real text everywhere, semantic heading and label, no images except the CSS check icon. Fonts are local woff2 (latin subset) with `font-display: swap`; load only those you use if you trim the list. Small client island, no dependency.

## Edge cases

Long words: `say` is ellipsised in rows, the sign wraps with `overflow-wrap: anywhere`. Empty input: placeholder text on sign and rows. Text with only spaces counts as empty. Non-latin text falls back to the next family in the stack (fonts are latin only). Browsers without base-select: native select, no previews.

## Do not change

The `data-face` values (CSS keys), the six letterings and their order, the green check asset.

## Tokens (public CSS variables)

`--shop-sign-bg`, `-fg`, `-line`, `-field-bg`, `-accent`, `-hint`, `-board-bg`, `-board-fg`, `-board-frame`, `-radius`, `-padding`, `-font`, `-hint-font`. Defaults are the measured values above.

## Extra-functionality variations (documented, not built)

- Font weight / size select that also drives the sign.
- Sign colour (chalk, neon, brass) select with swatches in the picker.
- Download the sign as PNG or copy its text.
- Controlled `value`/`onValueChange` props; faces passed as a prop with font-face URLs.
- Lettering search for a long list (combobox pattern).
