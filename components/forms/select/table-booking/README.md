# Table booking day picker

A booking card ("Book a table") whose day field is a real `<select>`. Closed, it is a small tear-off calendar tile (red top with the weekday, big day number). Open, the week appears as a strip of seven days, revealed by a circle that grows from the tile. The summary line below the tile follows the chosen day. Dates are real: today, tomorrow, then the next five days.

Source: "select with Reactive CSS" by Pavel Troshkin (@troshkin_pavel), https://codepen.io/Maseone/pen/01a22332-7bc9-7302-aea6-b860cb87e6f9. Own implementation: the look is measured from the source, the code is new. The behaviour uses the Reactive CSS library (MIT).

## Features

- Real `<select>` with seven real `<option>`s; value is the number of days from today.
- Customizable select (`appearance: base-select`): calendar-tile trigger that lifts on hover, week-strip picker with a circle reveal.
- Real dates from the browser clock through Reactive CSS `time()` and `format()`. Rolls over at midnight.
- Summary and tile fade in on change ("Tomorrow", "4 December, 19:30, table for two").
- Uncontrolled, with an optional change callback. Reduced motion and forced colors handled.

## Install and use

The dates and the summary follow the clock and the chosen day through Reactive CSS (`@reactivecss/core` 0.10.0, MIT), not React state or timers.

1. `pnpm add @reactivecss/core`
2. Copy `components/forms/select/_shared/reactive-runtime.tsx` (or inline it). It starts the runtime once: `import('@reactivecss/core').then((m) => m.start())` in an effect.
3. The component renders `<ReactiveRuntime />` and a `<style>` with the rules from `reactive.ts`. Do not move those rules into a `.css` import: the CSS pipeline of Next.js may drop `:on()` and `:when()`. Do not minify them either.

```tsx
import { TableBooking } from '@/components/forms/select/table-booking';

<TableBooking
    title="Book a table"
    subtitle="Two people, 19:30, Osteria Nove"
    label="Day"
    time="19:30"
    party="table for two"
    labels={{ today: 'Today', tomorrow: 'Tomorrow', tomorrowShort: 'Tmrw' }}
    locale="en-GB"
    defaultValue={1}
    name="day"
    onValueChange={(days) => console.log(days)}
/>
```

## Component and test data

- Component: the card, the calendar tile, the week-strip picker with the circle reveal, the real dates from the clock, the summary that follows the day, the fade.
- Test data (only in `demo.tsx`): "Book a table", "Two people, 19:30, Osteria Nove", the time, the party text, the words Today / Tomorrow / Tmrw and the locale. `index.tsx` has no demo content.

## Props

| Prop | Type | What |
|---|---|---|
| `title`, `subtitle` | `string` | card heading |
| `label` | `string` | accessible name of the select |
| `time`, `party` | `string` | summary line parts |
| `labels` | `{ today, tomorrow, tomorrowShort }` | words for the first two days |
| `days` | `number`, optional | days offered (default 7) |
| `locale` | `string`, optional | BCP 47 locale for names; set as `lang` on the card (default: page language) |
| `dateFormat` | `string`, optional | date pattern of the summary (default `d MMMM`) |
| `defaultValue` | `number`, optional | days from today (default 1) |
| `name`, `id` | `string`, optional | passed to the select |
| `onValueChange` | `(days: number) => void`, optional | |
| `className`, `style` | optional | on the card |

The select is uncontrolled. There is no `value` or `startDate` prop: the dates always come from the real clock. The server cannot know the visitor's date, so server HTML shows "Today, Tmrw, +2, +3..." and the real dates appear right after the runtime starts.

## Customising

Set the variables on the card or any ancestor. Each one defaults to the measured source value.

| Token | Default | What |
|---|---|---|
| `--table-booking-bg` | `oklch(1 0 0)` | card background |
| `--table-booking-ink` | `oklch(0.22 0.01 260)` | text |
| `--table-booking-red` | `oklch(58% 0.2 25)` | tile top, chosen day, focus outline |
| `--table-booking-radius` | `20px` | card radius |
| `--table-booking-font` | `system-ui, -apple-system, 'Segoe UI', sans-serif` | font stack |
| `--table-booking-tile-bg` | `oklch(1 0 0)` | tile background |
| `--table-booking-tile-border` | `oklch(0.22 0.01 260 / 0.14)` | tile border |
| `--table-booking-tile-radius` | `14px` | tile radius |
| `--table-booking-tile-shadow` | `oklch(0.22 0.01 260 / 0.1) 0 6px 16px` | tile shadow |
| `--table-booking-tile-shadow-hover` | `oklch(0.22 0.01 260 / 0.14) 0 10px 22px` | tile shadow on hover |
| `--table-booking-picker-bg` | `oklch(1 0 0)` | strip background |
| `--table-booking-picker-border` | `oklch(0.22 0.01 260 / 0.1)` | strip border |
| `--table-booking-picker-radius` | `18px` | strip radius |
| `--table-booking-picker-shadow` | `oklch(0.1 0.01 260 / 0.3) 0 20px 44px` | strip shadow |
| `--table-booking-hover` | `oklch(0.22 0.01 260 / 0.06)` | hovered day |
| `--table-booking-reveal-duration` | `460ms` | circle reveal duration |

## Browser support

`appearance: base-select`, `::picker(select)`, `<selectedcontent>`, `position-area` and `:open` are Chromium (Chrome and Edge 135+). Other browsers get a styled native select with options like "Tmrw 4"; card and summary are identical.

## Assets

None. The card uses no icons, images or custom fonts (system UI font).

## Credit

Design and idea: Pavel Troshkin (@troshkin_pavel), "select with Reactive CSS" on CodePen. The code here is an own React implementation.
