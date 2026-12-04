# Wallpaper select

A phone lock screen next to a real `<select>`, restyled with the customizable select (`appearance: base-select`). The open list is a swipeable cover-flow of wallpaper covers: swipe or scroll, tap one to use it. The lock screen repaints to the chosen cover and shows the real time and date.

## Component and test data

| Part | Where |
|---|---|
| Component: lock screen preview, cover-flow picker, morph between covers, clock, hint arrow | `index.tsx`, `wallpaper.css`, `reactive.ts` |
| Test data: "Wallpaper", the subtitle, the seven covers (Dune, Tide, Ember, ...) and their colours, hint text | `demo.tsx` only |

`index.tsx` holds no demo text. Every word and every cover is a prop.

## Features

- Real `<select>` with real `<option>`s (each an art swatch plus a name).
- Cover-flow list: horizontal scroll with snap, each cover tilts and fades by its position (CSS scroll-driven animation, no JS).
- Reactive CSS: the select is bound to `--cover`. `:when(--cover == "x")` sets the 13 art values of the lock screen, which morphs (700 ms, registered CSS properties). `--now: live(time(), 1s)` with `format()` and `text:` drives the clock. `select:on(change)` sets `--tried`, which fades the hint. No React state.
- Handwritten hint with an animated arrow. Reduced motion, forced colours, 52 px control, stacks on narrow screens.

## Install and use

```bash
pnpm add @reactivecss/core
```

1. Copy `components/forms/select/_shared/reactive-runtime.tsx` (or inline it). It calls `start()` from `@reactivecss/core` once.
2. The component renders `<ReactiveRuntime />` and `<style>{createReactiveCss(...)}</style>` inside its root. Keep the rules in a string, not a `.css` file. Do not minify them.
3. Pass data as props.

```tsx
import { Wallpaper, type WallpaperCover } from '@/components/forms/select/wallpaper';

const covers: WallpaperCover[] = [
    {
        value: 'sky',
        label: 'Sky',
        art: {
            w1: '70%', h1: '50%', x1: '30%', y1: '20%', c1: 'oklch(92% 0.07 85)',
            w2: '80%', h2: '60%', x2: '80%', y2: '85%', c2: 'oklch(58% 0.15 40)',
            ang: '165deg', c3: 'oklch(80% 0.1 72)', c4: 'oklch(50% 0.12 38)',
        },
    },
];

<Wallpaper
    name="wallpaper"
    title="Wallpaper"
    subtitle="Pick a cover."
    covers={covers}
    defaultValue="sky"
    hint="open it and swipe"
    label="Wallpaper"
    locale="en-GB"
/>
```

## Props

| Prop | Type | Notes |
|---|---|---|
| `title`, `subtitle` | `string` | heading and line under it |
| `covers` | `{ value, label, art }[]` | `art` = `{ w1,h1,x1,y1,c1, w2,h2,x2,y2,c2, ang, c3,c4 }` (two light spots over a diagonal gradient) |
| `hint` | `string` | handwritten label |
| `label` | `string` | accessible name of the select |
| `locale` | `string` | default `en-GB`; sets `lang` on the card, so the date names follow it |
| `timePattern`, `datePattern` | `string` | Reactive CSS date patterns, default `HH:mm` and `EEEE d MMMM` |
| `name`, `defaultValue`, `onValueChange` | | form name; first selected value; callback with the cover |

One card per page: the rules declare state names once.

## Customising

CSS variables on the card or a parent (defaults are the measured source values): `--wallpaper-bg` `oklch(0.24 0.02 265)`, `-fg` `oklch(0.95 0.005 265)`, `-border` `oklch(1 0 0 / 0.08)`, `-field` `oklch(1 0 0 / 0.06)`, `-field-hover` `oklch(1 0 0 / 0.1)`, `-field-border` `oklch(1 0 0 / 0.14)`, `-focus` `oklch(0.85 0.1 250)`, `-picker-bg` `oklch(0.15 0.012 265 / 0.92)`, `-picker-border` `oklch(1 0 0 / 0.12)`, `-hint` `oklch(75% 0.02 265)`, `-radius` `20px`, `-radius-field` `14px`, `-radius-picker` `22px`, `-font-hint` `'Gochi Hand'`, `-swap-duration` `700ms`, `-open-duration` `320ms`, `-open-ease` `cubic-bezier(0.2, 1.1, 0.4, 1)`, `-phone-width` `150px`.

Cover colours come from each cover's `art` object, not from variables.

## Browser support

`appearance: base-select` (Chromium 135+), `position-area` and `animation-timeline: view()` (Chromium 115+) are needed for the cover-flow. Other browsers show the card and lock screen with a plain native select listing the cover names; the lock screen still follows the choice.

## Assets

| File | Origin | Licence |
|---|---|---|
| `assets/hint-arrow.svg` | drawn in the source pen (inline SVG), https://codepen.io/Maseone/pen/01a22332-7bc9-7302-aea6-b860cb87e6f9 | not stated |
| `../_assets/fonts/gochi-hand.woff2` (via `fonts.css`) | Google Fonts, https://fonts.google.com/specimen/Gochi+Hand | SIL OFL 1.1 |

The covers are CSS gradients (no image files).

## Credit

Design from the pen "<select> with Reactive CSS": https://codepen.io/Maseone/pen/01a22332-7bc9-7302-aea6-b860cb87e6f9 . Author credit on the page: @troshkin_pavel. Own implementation in React and CSS.
