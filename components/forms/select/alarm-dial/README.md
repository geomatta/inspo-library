# Alarm dial

An alarm card built from two real `<select>` elements. The hour picker opens as a two-ring clock dial with a hand; the minute picker opens as four quarters. A live line under the digits says when the alarm rings next ("Rings in 20 h 27 min, tomorrow").

## Features

- Two native selects (`Hour`, `Minutes`) restyled with the customizable select (`appearance: base-select`, `::picker(select)`, `<button><selectedcontent>`). Forms, keyboard and screen readers work as for any select.
- Hour dial: 01 to 12 on the outer ring, 13 to 23 and 00 on the inner ring, a hand from the chosen hour to the centre, numbers pop in one after another, the dial spins in.
- Minutes: 00, 15, 30, 45 as four tiles in one row.
- Live text from the real clock, written by Reactive CSS rules (`live()`, `:when()`, `text:`), replays a small entrance when the alarm changes (`:changed()`).
- Blinking colon, handwritten "tap the hour" hint that fades after first use.
- `prefers-reduced-motion` and `forced-colors` handled.

## Install and use

Needs the Reactive CSS runtime (MIT):

```bash
pnpm add @reactivecss/core
```

1. Copy `../_shared/reactive-runtime.tsx` (or inline it). It is a client component that calls `start()` from `@reactivecss/core` once.
2. The component renders `<ReactiveRuntime />` and `<style>{reactiveCss}</style>` inside its root. Keep the rules in a TS string (`reactive.ts`), not in a `.css` file: a CSS pipeline can drop or reject `:on()` and `:when()`. Do not minify them (empty rules must stay).
3. Pass your own data as props (below). The component holds no sample content.
4. The live line, the hint and the entrance animation are Reactive CSS rules. React only keeps a screen-reader sentence.

## Component and test data

- Component: the card, the two selects, the dial and tile pickers, the hint drawing, the live "rings in" behaviour, all styling.
- Test data (only in `demo.tsx`): the title "Alarm", the subtitle "Weekdays", the hint text, the words of the live line, the start time 07:30.

## Props

| Prop | Type | Default |
| --- | --- | --- |
| `title` | `string` | required |
| `subtitle` | `string` | |
| `labels` | `AlarmDialLabels` (`ringsIn`, `hours`, `minutes`, `today`, `tomorrow`) | required |
| `defaultHour` | `number` (0-23) | required |
| `defaultMinute` | `number`, one of `minuteOptions` | required |
| `minuteOptions` | `number[]` | `[0, 15, 30, 45]` |
| `hintLabel` | `string`, omit to hide the hint | |
| `hourLabel`, `minuteLabel` | `string`, accessible names | `Hour`, `Minutes` |
| `hourName`, `minuteName` | `string`, form field names | |
| `onChange` | `({ hour, minute }) => void` | |
| `className` | `string` | |

```tsx
import { AlarmDial, type AlarmDialLabels } from '@/components/forms/select/alarm-dial';

const labels: AlarmDialLabels = {
    ringsIn: 'Rings in',
    hours: 'h',
    minutes: 'min',
    today: 'today',
    tomorrow: 'tomorrow',
};

<AlarmDial
    title="Alarm"
    subtitle="Weekdays"
    hintLabel="tap the hour"
    labels={labels}
    defaultHour={7}
    defaultMinute={30}
    hourName="hour"
    minuteName="minute"
/>;
```

Leave about 18rem of free space under the card: the dial opens below the digits.

## Customising

Set any of these on the root or an ancestor (`style` or CSS). Defaults are the source's measured values.

| Variable | Default |
| --- | --- |
| `--alarm-dial-bg` | `oklch(0.19 0.02 50)` |
| `--alarm-dial-fg` | `oklch(0.9 0.02 70)` |
| `--alarm-dial-sub` | `oklch(0.72 0.03 70)` |
| `--alarm-dial-accent` (amber: digits, hand, picked) | `oklch(0.82 0.15 72)` |
| `--alarm-dial-accent-ink` (text on amber) | `oklch(0.2 0.03 60)` |
| `--alarm-dial-rings` / `-rings-strong` | `oklch(0.78 0.03 70)` / `oklch(0.96 0.02 70)` |
| `--alarm-dial-dial-bg` | `oklch(0.23 0.02 50)` |
| `--alarm-dial-dial-fg` / `-dial-inner-fg` | `oklch(0.92 0.02 70)` / `oklch(0.8 0.03 70)` |
| `--alarm-dial-hint` | `oklch(0.8 0.08 72)` |
| `--alarm-dial-radius` | `20px` |
| `--alarm-dial-padding` | `20px` |
| `--alarm-dial-font` | `system-ui, -apple-system, 'Segoe UI', sans-serif` |
| `--alarm-dial-digit-font` | `'Bricolage Grotesque', system-ui, sans-serif` |
| `--alarm-dial-hint-font` | `'Gochi Hand', 'Comic Sans MS', cursive` |
| `--alarm-dial-dial-duration` | `420ms` |
| `--alarm-dial-dial-ease` | `cubic-bezier(0.3, 1.35, 0.5, 1)` |

## Browser support

The custom picker needs `appearance: base-select` (Chromium 135+) and CSS `sin()`/`cos()`. Other browsers get two plain native selects with the same options, the live text and the card.

## Assets

| File | Origin | Licence |
| --- | --- | --- |
| `assets/hint-arrow.svg` | drawn in the source pen's hint markup (CodePen 01a22332-7bc9-7302-aea6-b860cb87e6f9) | not stated |
| `../_assets/fonts/bricolage-grotesque.woff2` | Google Fonts, Bricolage Grotesque | SIL OFL 1.1 |
| `../_assets/fonts/gochi-hand.woff2` | Google Fonts, Gochi Hand | SIL OFL 1.1 |

The arrow is also inlined in `index.tsx` so it takes `currentColor`.

## Credit

Inspired by [select with Reactive CSS](https://codepen.io/Maseone/pen/01a22332-7bc9-7302-aea6-b860cb87e6f9) on CodePen, author credit on the page: @troshkin_pavel. The pen states no licence: this is an own implementation (own Reactive CSS rules and CSS); no code was copied.
