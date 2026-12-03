# Who's awake? time zone select

A teammate select where every row shows the teammate local time. Below it a large live clock (hours:minutes and seconds) and the date of the chosen teammate, and one line that says if it is a good time to call. When the chosen teammate is probably asleep the whole card turns to a night palette.

Own implementation (React + CSS + Reactive CSS). Credit: the look and behaviour follow the card "Who's awake?" of the pen [<select> with Reactive CSS](https://codepen.io/Maseone/pen/01a22332-7bc9-7302-aea6-b860cb87e6f9) by Pavel Troshkin (@troshkin_pavel). The pen's CSS was used to measure values only; no source code is copied.

## Features
- Real `<select>` and `<option>` elements: accessible, keyboard and forms work.
- Customizable select (`appearance: base-select`): rich closed control and picker, open animation, chevron, check mark.
- Value change animation, `prefers-reduced-motion` and `forced-colors` support, touch targets of 44px.
- Behaviour (state, events, conditions, live values) is Reactive CSS. Content is typed props. Every visual value is a CSS variable.

## Install and use
1. `pnpm add @reactivecss/core` (0.10.0, MIT).
2. Copy `components/forms/select/_shared/reactive-runtime.tsx` (a client component that calls `start()` once) or inline it.
3. Render `<ReactiveRuntime />` and `<style>{reactiveCss}</style>` inside the component root. The rules live in a TS string (`reactive.ts`), not in a `.css` file, because Next's CSS pipeline can drop `:on()` and `:when()`. Do not minify them.
4. Pass the data as props. Example:

```tsx
<WhosAwake
  title="Who's awake?" subtitle="Pick a teammate." selectLabel="Teammate"
  awakeText="Awake." asleepText="Probably asleep."
  defaultValue="Europe/Lisbon"
  teammates={[{ zone: 'Europe/Lisbon', name: 'Ana Costa', place: 'Lisbon', initials: 'AC', hue: 30 }]}
/>
```

## Component and test data
Component: the card, the teammate select with a live time per row, the large clock, the day line, the awake/asleep line, the night palette. Test data (only in `demo.tsx`): teammate names, places, initials, hues and zones, titles and both status lines.

## Props
```ts
type WhosAwakeTeammate = { zone: string; name: string; place: string; initials: string; hue: number };
type WhosAwakeProps = {
  title: string; subtitle: string; selectLabel: string; awakeText: string; asleepText: string;
  teammates: WhosAwakeTeammate[];
  defaultValue?: string; onValueChange?: (zone: string) => void; name?: string;
  awakeFrom?: number; awakeUntil?: number; lang?: string;
  className?: string; style?: CSSProperties;
};
```

Reactive rules: see `reactive.ts` and `AI.md`. Plain CSS: layout, the customizable select, the night colour mix (`@property --whos-awake-night`), keyframes, reduced motion, forced colors. React: the hydration pattern for `<button><selectedcontent>`, the `onValueChange` callback and the markup.

The reactive parts need JavaScript. Without it the server HTML is a usable native select.

## Customising
Every value is a `--whos-awake-*` custom property defined on the root with the measured default. Override it through the `style` prop (or a parent rule with higher specificity than `[data-whos-awake]`).

```tsx
<WhosAwake style={{ ['--whos-awake-card-radius' as string]: '8px' }} />
```

| Token | Default |
|---|---|
| `--whos-awake-font` | `system-ui, -apple-system, 'Segoe UI', sans-serif` |
| `--whos-awake-card-border` | `oklch(0.24 0.01 260 / 0.08)` |
| `--whos-awake-card-radius` | `18px` |
| `--whos-awake-card-padding` | `20px` |
| `--whos-awake-card-shadow` | `oklch(0 0 0 / 0.04) 0 1px 2px, oklch(0.3 0.02 260 / 0.07) 0 12px 32px` |
| `--whos-awake-control-radius` | `12px` |
| `--whos-awake-control-height` | `42px` |
| `--whos-awake-focus` | `oklch(0.55 0.17 255)` |
| `--whos-awake-ico-bg-day` | `oklch(0.24 0.01 260 / 0.07)` |
| `--whos-awake-avatar-bg` | `90% 0.06` |
| `--whos-awake-avatar-ink` | `42% 0.11` |
| `--whos-awake-awake-dot` | `oklch(0.68 0.16 150)` |
| `--whos-awake-asleep-dot` | `oklch(0.82 0.1 90)` |
| `--whos-awake-asleep-opacity` | `0.55` |
| `--whos-awake-card-bg-day` | `oklch(100% 0 0)` |
| `--whos-awake-card-bg-night` | `oklch(23% 0.05 272)` |
| `--whos-awake-control-bg-day` | `oklch(100% 0 0)` |
| `--whos-awake-control-bg-night` | `oklch(31% 0.05 272)` |
| `--whos-awake-picker-bg-day` | `oklch(100% 0 0)` |
| `--whos-awake-picker-bg-night` | `oklch(27% 0.05 272)` |
| `--whos-awake-ink-day` | `oklch(24% 0.01 260)` |
| `--whos-awake-ink-night` | `oklch(94% 0.02 272)` |
| `--whos-awake-line-day` | `oklch(24% 0.01 260 / 0.16)` |
| `--whos-awake-line-night` | `oklch(94% 0.02 272 / 0.18)` |
| `--whos-awake-hover-day` | `oklch(24% 0.01 260 / 0.06)` |
| `--whos-awake-hover-night` | `oklch(94% 0.02 272 / 0.1)` |
| `--whos-awake-muted-day` | `oklch(50% 0.01 260)` |
| `--whos-awake-muted-night` | `oklch(76% 0.03 272)` |
| `--whos-awake-night-duration` | `900ms` |
| `--whos-awake-hop-duration` | `320ms` |
| `--whos-awake-card-bg` | `color-mix( in oklch, var(--whos-awake-card-bg-day), var(--whos-awake-card-bg-night) calc(var(--whos-awake-night) * 100%) )` |
| `--whos-awake-control-bg` | `color-mix( in oklch, var(--whos-awake-control-bg-day), var(--whos-awake-control-bg-night) calc(var(--whos-awake-night) * 100%) )` |
| `--whos-awake-picker-bg` | `color-mix( in oklch, var(--whos-awake-picker-bg-day), var(--whos-awake-picker-bg-night) calc(var(--whos-awake-night) * 100%) )` |
| `--whos-awake-ink` | `color-mix( in oklch, var(--whos-awake-ink-day), var(--whos-awake-ink-night) calc(var(--whos-awake-night) * 100%) )` |
| `--whos-awake-control-line` | `color-mix( in oklch, var(--whos-awake-line-day), var(--whos-awake-line-night) calc(var(--whos-awake-night) * 100%) )` |
| `--whos-awake-hover` | `color-mix( in oklch, var(--whos-awake-hover-day), var(--whos-awake-hover-night) calc(var(--whos-awake-night) * 100%) )` |
| `--whos-awake-muted` | `color-mix( in oklch, var(--whos-awake-muted-day), var(--whos-awake-muted-night) calc(var(--whos-awake-night) * 100%) )` |
| `--whos-awake-ico-bg` | `var(--whos-awake-ico-bg-day)` |

## Browser support
Browsers without `appearance: base-select` (everything except Chromium 135+) render a plain native select; the rich option content shows as text. Everything else still works. Do not polyfill.

## Assets
| File (relative to the instance folder) | Origin | Licence |
|---|---|---|
| `assets/chevron.svg` | Source CSS data-URI mask (picker chevron), extracted | not stated |

Fonts are SIL OFL 1.1 from Google Fonts (local woff2 in `components/forms/select/_assets/fonts/`).

## Credit
Source pen: https://codepen.io/Maseone/pen/01a22332-7bc9-7302-aea6-b860cb87e6f9 (author on the page: @troshkin_pavel). Licence of the source: not stated. This component is an own implementation.
