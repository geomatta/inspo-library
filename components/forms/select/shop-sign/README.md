# Shop sign

A cream card with a text input, a lettering select and a chalkboard sign. The picker previews each of six letterings with your own words; the sign below shows the words in the chosen lettering.

## Features

- Native select restyled with the customizable select (`appearance: base-select`, `::picker(select)`, `<button><selectedcontent>`).
- Picker rows show the lettering name (small caps) above the typed words set in that font; the picked row has a green check.
- Closed select shows name and a preview of the words in the chosen font.
- Chalkboard sign follows the input and the chosen lettering. Empty input shows "Your words here".
- Rows slide in one after another; handwritten "type your own" hint fades once you type.
- `prefers-reduced-motion` and `forced-colors` handled.

## Install and use

Needs the Reactive CSS runtime (MIT):

```bash
pnpm add @reactivecss/core
```

1. Copy `../_shared/reactive-runtime.tsx` (or inline it). It is a client component that calls `start()` from `@reactivecss/core` once.
2. The component renders `<ReactiveRuntime />` and `<style>{reactiveCss}</style>` inside its root. Keep the rules in a TS string (`reactive.ts`), not in a `.css` file: a CSS pipeline can drop or reject `:on()` and `:when()`. Do not minify them (empty rules must stay).
3. Pass your own data as props (below). The component holds no sample content.
4. The sign, the picker previews, the hint and the lettering switch are Reactive CSS rules. React only keeps the `onChange` callback and the select hydration switch.

## Component and test data

- Component: the card, the input, the picker rows, the chalkboard, the hint drawing, the six font rules, and the Reactive CSS that mirrors the words into the sign and every picker row.
- Test data (only in `demo.tsx`): title, subtitle, input label, "Fresh bread from seven", "Your words here", the hint text, the face list with its labels.

## Props

| Prop | Type | Default |
| --- | --- | --- |
| `title` | `string` | required |
| `subtitle` | `string` | |
| `inputLabel` | `string` | required |
| `defaultText` | `string` | required |
| `emptyText` | `string`, shown when the input is empty | required |
| `faces` | `ShopSignFace[]` (`{ value, label }`) | required |
| `defaultFace` | `string`, a `value` from `faces` | required |
| `hintLabel` | `string`, omit to hide | |
| `faceLabel` | `string`, accessible name | `Typeface` |
| `maxLength` | `number` | `40` |
| `textName`, `faceName` | `string`, form field names | |
| `onChange` | `({ text, face }) => void` | |

```tsx
const faces: ShopSignFace[] = [
    { value: 'fraunces', label: 'Fraunces' },
    { value: 'caveat', label: 'Caveat' },
];

<ShopSign
    title="Shop sign"
    subtitle="Write it, then pick the lettering."
    inputLabel="Your words"
    defaultText="Fresh bread from seven"
    emptyText="Your words here"
    hintLabel="type your own"
    faces={faces}
    defaultFace="fraunces"
/>;
```

The CSS has a font rule for each of six values: `fraunces`, `bricolage`, `instrument`, `unbounded`, `caveat`, `dmmono`. For another value, add a `[data-part='say'][data-face='x']` and a `[data-part='sign'][data-face='x']` rule.

## Customising

| Variable | Default |
| --- | --- |
| `--shop-sign-bg` | `oklch(0.97 0.02 85)` |
| `--shop-sign-fg` | `oklch(0.24 0.02 60)` |
| `--shop-sign-line` (field borders) | `oklch(0.24 0.02 60 / 0.2)` |
| `--shop-sign-field-bg` | `oklch(1 0 0)` |
| `--shop-sign-accent` (focus, check) | `oklch(0.45 0.1 160)` |
| `--shop-sign-hint` | `oklch(0.5 0.03 60)` |
| `--shop-sign-board-bg` | `oklch(0.27 0.035 160)` |
| `--shop-sign-board-fg` | `oklch(0.93 0.06 90)` |
| `--shop-sign-board-frame` | `oklch(0.36 0.05 60)` |
| `--shop-sign-radius` | `20px` |
| `--shop-sign-padding` | `20px` |
| `--shop-sign-font` | `system-ui, -apple-system, 'Segoe UI', sans-serif` |
| `--shop-sign-hint-font` | `'Gochi Hand', 'Comic Sans MS', cursive` |

## Browser support

`appearance: base-select` (Chromium 135+). Elsewhere a native select listing "Name words" per option (no previews); input and sign still work.

## Assets

| File | Origin | Licence |
| --- | --- | --- |
| `assets/hint-arrow.svg` | drawn in the source pen's hint markup (CodePen 01a22332-7bc9-7302-aea6-b860cb87e6f9) | not stated |
| `assets/check.svg` | data-URI SVG in the source pen's CSS (same pen) | not stated |
| `../_assets/fonts/fraunces.woff2` | Google Fonts, Fraunces | SIL OFL 1.1 |
| `../_assets/fonts/bricolage-grotesque.woff2` | Google Fonts, Bricolage Grotesque | SIL OFL 1.1 |
| `../_assets/fonts/instrument-serif.woff2`, `instrument-serif-italic.woff2` | Google Fonts, Instrument Serif | SIL OFL 1.1 |
| `../_assets/fonts/unbounded.woff2` | Google Fonts, Unbounded | SIL OFL 1.1 |
| `../_assets/fonts/caveat.woff2` | Google Fonts, Caveat | SIL OFL 1.1 |
| `../_assets/fonts/dm-mono.woff2` | Google Fonts, DM Mono | SIL OFL 1.1 |
| `../_assets/fonts/gochi-hand.woff2` | Google Fonts, Gochi Hand | SIL OFL 1.1 |

The hint arrow is also inlined in `index.tsx` so it takes `currentColor`.

## Credit

Inspired by [select with Reactive CSS](https://codepen.io/Maseone/pen/01a22332-7bc9-7302-aea6-b860cb87e6f9) on CodePen, author credit on the page: @troshkin_pavel. The pen states no licence: this is an own implementation; no code was copied.
