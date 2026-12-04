# Remind me

A dark card with a customizable select ("in 15 minutes") whose open list is a drum roll: the options scroll and snap like a wheel, the centre one is highlighted in amber. Below, the big result time ("At 11:19") and day ("Thursday 3 December") follow the choice and the live clock.

Instance of the "select with Reactive CSS" pen (card "Remind me"). Own implementation. The clock, time text, figure animation and hint are Reactive CSS rules (`@reactivecss/core` 0.10.0).

## Features

- Real native `<select name="remind-in">`; drum look via `appearance: base-select`, scroll snap and a scroll-driven animation (`view()` timeline) that tilts options away from the centre.
- Live clock: time = now + chosen minutes, refreshed every second; the figure fades in when the choice changes.
- Handwritten hint ("open it and scroll") that fades out after first use.
- Uncontrolled select with an `onChange` callback, reduced motion, forced colors.

## Install and use

```bash
pnpm add @reactivecss/core
```

Copy the `_shared/reactive-runtime.tsx` helper (it starts the runtime once), or call `start()` from `@reactivecss/core` yourself. The component renders `<ReactiveRuntime />` and `<style>{reactiveCss}</style>` for you. The rules live in `reactive.ts` as a string, not in a `.css` file, because a bundler's CSS pipeline can drop `:on()` and `:when()` selectors. Do not minify that string.

```tsx
import { RemindMe, type RemindMeOption } from '@/components/forms/select/remind-me';

const options: RemindMeOption[] = [
    { value: 15, label: 'in 15 minutes' },
    { value: 60, label: 'in 1 hour' },
];

<RemindMe
    options={options}
    title="Remind me"
    subtitle="Call the plumber back"
    atLabel="At"
    hint="open it and scroll"
    defaultValue={15}
    locale="en-GB"
    onChange={(minutes) => schedule(minutes)}
/>;
```

## Component and test data

| Part | What it is |
|---|---|
| Component | Drum picker, scroll snap, live clock (now + minutes), figure animation, hint that hides after first use, hydration guard. |
| Test data (only in `demo.tsx`) | The 11 option labels and minute values, title, subtitle, "At" label, hint text, start value, locale. |

## Props

| Prop | Type | Required |
|---|---|---|
| `options` | `{ value: number (minutes), label }[]` | yes |
| `title` / `subtitle` | `string` | yes |
| `atLabel` | `string`, text before the time | yes |
| `hint` | `string` (empty hides it) | yes |
| `defaultValue` | `number`, must match an option | yes |
| `drumLabel` | `string`, accessible name (default `When`) | no |
| `onChange` | `(minutes) => void` | no |
| `name` | `string` (default `remind-in`) | no |
| `locale` | `string`, language of weekday and month names (default: the page language) | no |
| `className` | `string` | no |

The select is uncontrolled. There is no `value` prop.

## Customising

Set any `--remind-me-*` variable on the component or an ancestor.

| Token | Default |
|---|---|
| `--remind-me-font` | `system-ui, -apple-system, 'Segoe UI', sans-serif` |
| `--remind-me-hand-font` | `'Gochi Hand', 'Comic Sans MS', cursive` |
| `--remind-me-ink` / `-ink-strong` / `-muted` | `oklch(0.96 0.01 270)` / `oklch(0.97 0.01 270)` / `oklch(0.8 0.04 272)` |
| `--remind-me-card-bg` | `radial-gradient(120% 100% at 15% 0%, oklch(0.38 0.1 276), oklch(0.19 0.04 272) 70%)` |
| `--remind-me-card-radius` / `-card-shadow` | `18px` / `0 18px 40px oklch(0.2 0.06 272 / 0.35)` |
| `--remind-me-field-bg` / `-field-bg-hover` | `oklch(1 0 0 / 0.07)` / `oklch(1 0 0 / 0.11)` |
| `--remind-me-line` / `-field-radius` | `oklch(1 0 0 / 0.16)` / `14px` |
| `--remind-me-accent` / `-selected` | `oklch(0.84 0.12 85)` / `oklch(0.86 0.13 85)` |
| `--remind-me-picker-bg` / `-picker-fade` | `oklch(0.23 0.05 272)` / `oklch(0.17 0.04 272)` |
| `--remind-me-picker-radius` / `-picker-shadow` | `18px` / `0 24px 60px oklch(0.1 0.05 272 / 0.55)` |
| `--remind-me-hint` | `oklch(84% 0.05 272)` |
| `--remind-me-ease` | `cubic-bezier(0.2, 0.7, 0.3, 1)` |
| `--remind-me-open-ease` / `-open-duration` | `cubic-bezier(0.2, 1.2, 0.4, 1)` / `320ms` |

## Browser support

Drum needs `appearance: base-select`, `scroll-initial-target` and scroll-driven animations: Chromium (Chrome, Edge 135+). Other browsers show a styled native select (the time still follows the choice).

## Assets

| File | Origin | Licence |
|---|---|---|
| `assets/chevrons-updown.svg` | Drawn in the source CSS (data-URI mask), https://codepen.io/Maseone/pen/01a22332-7bc9-7302-aea6-b860cb87e6f9 | not stated |
| `assets/hint-arrow.svg` | Drawn in the source HTML (inline svg), same pen | not stated |
| `../_assets/fonts/gochi-hand.woff2` (declared in `../_assets/fonts/fonts.css`) | Google Fonts, https://fonts.google.com/specimen/Gochi+Hand | SIL OFL 1.1 |

The arrow is also inlined in `index.tsx` (it needs `currentColor` and a bobbing animation); the file in `assets/` is the same drawing.

## Credit

Design and idea: the pen "select with Reactive CSS" (https://codepen.io/Maseone/pen/01a22332-7bc9-7302-aea6-b860cb87e6f9), author credit on the page: @troshkin_pavel. This is an own implementation; values were measured from the original.
