# Prompt: build the "Shop sign" card

Build a React 19 + TypeScript + Tailwind 4 client component `ShopSign` in `components/forms/select/shop-sign/`: a cream card with a text input, a lettering `<select>` restyled with the customizable select (`appearance: base-select`) whose open picker previews each lettering with the typed words, and a chalkboard sign showing the words in the chosen lettering.

## Files and assets

- `index.tsx`, `reactive.ts`, `shop-sign.css` (imported from index.tsx), `demo.tsx`, `meta.ts`.
- `components/forms/select/shop-sign/assets/hint-arrow.svg`: viewBox 0 0 50 100, path `M2 98 C 1 60, 18 24, 48 3 M33 5 L49 2 L45 19`, stroke currentColor 2.2, round caps/joins, no fill. Inline the same path in JSX so it takes `currentColor`.
- `components/forms/select/shop-sign/assets/check.svg`: 20x20, path `M6 10.5 8.8 13 14 7.5`, white stroke 2, round. Use it from CSS: `background: url('./assets/check.svg') center / 100% auto no-repeat <green>`.
- Fonts in `components/forms/select/_assets/fonts/` (`fonts.css` declares Fraunces, Bricolage Grotesque 500/750, Instrument Serif regular and italic, Unbounded, Caveat, DM Mono, Gochi Hand). `import '../_assets/fonts/fonts.css'` in index.tsx.

## Look (measured)

Card: relative, padding 20, radius 20, bg `oklch(0.97 0.02 85)`, color `oklch(0.24 0.02 60)`, font 400 15px/1.5 system-ui, shadow `oklch(0 0 0/.05) 0 1px 2px, oklch(.3 .03 60/.1) 0 14px 34px`. Header: margin-bottom 12; h2 "Shop sign" 17px/650/-0.01em; sub "Write it, then pick the lettering." 13px opacity .65.

Label "Your words": grid, gap 4, margin-bottom 10; caption 11px uppercase, letter-spacing .04em, opacity .6 (label font 12px/600). Input text, `maxlength=40`, `autocomplete=off`, value "Fresh bread from seven": padding 10px 12px (min-height 44), border 1px `oklch(0.24 0.02 60/.2)`, radius 10, bg white, font 400 16px/1.2 system-ui, focus-visible outline 2px `oklch(0.45 0.1 160)` offset 1.

Hint "type your own": absolute, `inset: 68px 20px auto auto`, z 2, Gochi Hand `clamp(21px,3.2vmin,26px)`/1, color `oklch(0.5 0.03 60)`, label rotate -4deg; arrow svg `inset: calc(100% + 2px) auto auto -16px` (viewport < 480px: inline-start 6px), height 22px, rotate 200deg, bob `2.4s ease-in-out infinite` (translate 0 -4px at 50%); fades (opacity 0, 500ms) after the first edit.

Select closed: `appearance: base-select` on select and `::picker(select)`; flex, centred, width 100%, min-height 44, padding 8px 12px, border 1px `oklch(0.24 0.02 60/.2)`, radius 12, bg white; hover border `oklch(0.24 0.02 60/.4)`; focus-visible outline 2px green offset 2; `button{display:contents}`; `::picker-icon{content:"▾"; margin-inline-start:auto; opacity:.6}`; option padding reset to 0 and `::checkmark` hidden first. `selectedcontent`: flex, baseline, gap 10, min-width 0, flex 1; `fname` 12px/600 opacity .6, no shrink; `say` 18px, nowrap, ellipsis.

Picker: box-sizing border-box, `inline-size: anchor-size(width)`, margin-block 8, padding 6, border 1px `oklch(0.24 0.02 60/.12)`, radius 14, bg white, color `oklch(0.24 0.02 60)`, shadow `oklch(0.15 0.02 60/.2) 0 18px 40px`. Six options in order, value / name: fraunces "Fraunces", bricolage "Bricolage", instrument "Instrument Serif", unbounded "Unbounded", caveat "Caveat", dmmono "DM Mono". Option markup: `<span class=fname>Name</span> <span class=say data-face=value>words</span>`. Option: relative, grid, gap 2, padding 8px 44px 8px 14px, radius 10, transparent, bg transition 120ms; `fname` 600 10.5px/1 system-ui uppercase letter-spacing .08em opacity .5; `say` 24px/1.2 nowrap ellipsis. Hover/focus-visible bg `oklch(0.24 0.02 60/.05)`. Checked bg `oklch(0.45 0.1 160/.08)` + `::after` (20px circle, `inset-inline-end:14px; inset-block-start:calc(50% - 10px)`, the check svg over `oklch(0.45 0.1 160)`). While open each option animates `line-in 320ms cubic-bezier(0.2,0.9,0.3,1) backwards` with delay `0.04s * index` (index custom property; no `sibling-index()`), from opacity 0 and translateX(-14px). Write the open state as `select:open ...`, never `::picker(select):popover-open`.

Lettering rules keyed by `data-face` (picker say, closed say, sign): fraunces `Fraunces, Georgia, serif`; bricolage `"Bricolage Grotesque", system-ui, sans-serif` weight 750; instrument `"Instrument Serif", Georgia, serif` italic; unbounded `Unbounded, system-ui, sans-serif` letter-spacing -0.01em; caveat `Caveat, cursive`; dmmono `"DM Mono", ui-monospace, monospace` letter-spacing -0.02em.

Sign: grid, place-items center, min-height 104, margin-top 14, padding 14px 18px, border 6px solid `oklch(0.36 0.05 60)`, radius 8, bg `oklch(0.27 0.035 160)`, color `oklch(0.93 0.06 90)`, font-size `clamp(26px, 4.2vw, 36px)`, line-height 1.1, text-align center, `overflow-wrap: anywhere`, box-shadow `oklch(0 0 0/.35) 0 0 30px inset`.

## Install and data

`pnpm add @reactivecss/core` (0.10.0). Add `components/forms/select/_shared/reactive-runtime.tsx`: a `'use client'` component with a module flag, `useEffect(() => { if (!started) { started = true; void import('@reactivecss/core').then((m) => m.start()); } }, [])`, returning null. Render `<ReactiveRuntime />` and `<style>{reactiveCss}</style>` inside the card; rules in `reactive.ts` (TS string, never a .css import, not minified).

Props (no sample content in index.tsx): `title`, `subtitle?`, `inputLabel`, `defaultText`, `emptyText`, `faces: { value; label }[]`, `defaultFace`, `hintLabel?`, `faceLabel?` (default Typeface), `maxLength?` (40), `textName?`, `faceName?`, `onChange?`. Test data in demo.tsx: "Shop sign", "Write it, then pick the lettering.", "Your words", "Fresh bread from seven", "Your words here", "type your own", faces fraunces/Fraunces, bricolage/Bricolage, instrument/Instrument Serif, unbounded/Unbounded, caveat/Caveat, dmmono/DM Mono, default fraunces.

## Behaviour

The root has `data-shop-sign`, `data-text`, `data-empty`, `data-face`. Input and select are uncontrolled. Each option holds `<span fname>label</span> <span say data-face=value>words</span>`; the sign is `<p data-part="sign" data-face=...>words</p>`. Server HTML shows the default words. Reactive rules:

```css
[data-shop-sign] {
    --sign-say: state(attr(data-text));
    --sign-empty: state(attr(data-empty));
    --sign-face: state(attr(data-face));
    --sign-tried: state(false);
    --sign-clean: trim(--sign-say);
}
[data-shop-sign] [data-part='line'] input:on(input) { --sign-say: set(event(value)); --sign-tried: set(true); }
[data-shop-sign] [data-part='faces']:on(change) { --sign-face: set(event(value)); }
[data-shop-sign]:when(--sign-clean != "") :is([data-part='say'], [data-part='sign']) { text: var(--sign-say); }
[data-shop-sign]:when(--sign-clean == "") :is([data-part='say'], [data-part='sign']) { text: var(--sign-empty); }
[data-shop-sign] [data-part='sign'] { --attr-data-face: var(--sign-face); }
[data-shop-sign]:when(--sign-tried) [data-part='hint'] { opacity: 0; }
```

Font rules stay plain CSS, one per face value, on `[data-part='say'][data-face]` and `[data-part='sign'][data-face]`. Small React code that stays: the hydration switch for `<button><selectedcontent/></button>` (`useSyncExternalStore(() => () => {}, () => true, () => false)`, `createElement('selectedcontent')`), and an `onChange` on the article that reads the input and select by refs.

## Tokens (public CSS variables, default = value above)

`--shop-sign-bg`, `-fg`, `-line`, `-field-bg`, `-accent`, `-hint`, `-board-bg`, `-board-fg`, `-board-frame`, `-radius` (20px), `-padding` (20px), `-font`, `-hint-font`. Implement as internal vars `--ss-x: var(--shop-sign-x, default)`.

## Browser support and fallback

Chromium 135+. Elsewhere a native select ("Name words" per option, min-height 44), the input and the sign still work.

## Accessibility

Visible label for the input, `aria-label="Typeface"` on the select, article labelled by the h2, hint aria-hidden, focus rings, `prefers-reduced-motion` (no row entrance, no hint bob), `forced-colors` (checked row Highlight/HighlightText, card border).

## Verify

1. Closed card vs reference: input, select preview in Fraunces, green-framed chalkboard sign.
2. Open select: six rows, each name over words in its font, check on the picked row, rows slide in one by one.
3. Type: preview, rows and sign update live; clear the input: "Your words here"; hint fades after first key.
4. Pick each lettering: sign font changes (bricolage 750, instrument italic, unbounded, caveat, dm mono).
5. Keyboard: Tab, arrows, Enter, Esc, type-ahead; focus rings visible.
6. 375px: picker as wide as the select, nothing clipped, long text ellipsised.
7. Reduced motion, forced colors. Server HTML is a plain select.
