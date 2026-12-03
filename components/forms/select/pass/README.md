# Pass (boarding pass seat picker)

A boarding-pass card whose seat field is a real `<select>`. Open it and the list becomes an aircraft-nose seat map: taken seats are hatched, the exit row is green, the chosen seat is blue. The "Place" and "Extra" facts on the pass follow the chosen seat.

Source: "select with Reactive CSS" by Pavel Troshkin (@troshkin_pavel), https://codepen.io/Maseone/pen/01a22332-7bc9-7302-aea6-b860cb87e6f9. This is an own implementation: the look is measured from the source, the code is new. The behaviour uses the Reactive CSS library (MIT).

## Features

- Real `<select>` with real `<option>`s: keyboard, typeahead, forms and screen readers work.
- Customizable select (`appearance: base-select`): ticket-stub trigger, seat-map picker, seats pop in one after another.
- Taken seats are `disabled` options (hatched, not selectable). Exit-row seats are green.
- Facts (Place, Extra) update and fade in when the seat changes.
- Ticket notches cut into both sides of the card with a CSS mask.
- Uncontrolled, with an optional change callback. Reduced motion and forced colors handled.

## Install and use

The facts follow the seat through Reactive CSS (`@reactivecss/core` 0.10.0, MIT), not React state.

1. `pnpm add @reactivecss/core`
2. Copy `components/forms/select/_shared/reactive-runtime.tsx` (or inline it). It starts the runtime once: `import('@reactivecss/core').then((m) => m.start())` in an effect.
3. The component renders `<ReactiveRuntime />` and a `<style>` with the rules from `reactive.ts`. Do not move those rules into a `.css` import: the CSS pipeline of Next.js may drop `:on()` and `:when()`. Do not minify them either.

```tsx
import { Pass } from '@/components/forms/select/pass';

<Pass
    label="Boarding pass LIS to OSL"
    from={{ code: 'LIS', place: 'Lisbon', time: '07:40' }}
    to={{ code: 'OSL', place: 'Oslo', time: '12:15' }}
    seats={[
        { value: '10A' },
        { value: '10B', disabled: true },
        { value: '12A', exit: true },
        // ... four seats per row
    ]}
    columns={['A', 'B', 'C', 'D']}
    windowColumns={['A', 'D']}
    note="Row 12 is the exit row: more legroom, £18."
    labels={{ seat: 'Seat', place: 'Place', extra: 'Extra', window: 'Window', aisle: 'Aisle', free: 'Free', exit: '£18, legroom' }}
    defaultValue="14C"
    name="seat"
    onValueChange={(seat) => console.log(seat)}
/>
```

## Component and test data

- Component: card layout, ticket notches, seat-map picker, hatched taken seats, exit-row look, facts that follow the seat, the fade.
- Test data (only in `demo.tsx`): the route (LIS to OSL), the 24 seats and which are taken or exit, the words, the price text and the note. `index.tsx` has no demo content.

## Props

All data props are required.

| Prop | Type | What |
|---|---|---|
| `label` | `string` | accessible name of the card |
| `from`, `to` | `{ code, place, time }` | route ends |
| `seats` | `{ value, disabled?, exit? }[]` | four per row, A to D |
| `columns` | 4 strings | letters above the map |
| `windowColumns` | `string[]` | letters by the window |
| `note` | `string` | line under the seat row |
| `labels` | `{ seat, place, extra, window, aisle, free, exit }` | visible words; `exit` is the Extra fact for an exit seat |
| `defaultValue` | `string` | seat chosen at first |
| `name`, `id` | `string` | passed to the select |
| `onValueChange` | `(seat: string) => void` | optional |
| `className`, `style` | | on the card |

The select is uncontrolled: the browser keeps the value and Reactive CSS keeps the facts. There is no `value` prop.

## Customising

Set the variables on the card or any ancestor. Each one defaults to the measured source value.

| Token | Default | What |
|---|---|---|
| `--pass-bg` | `oklch(0.97 0.008 240)` | card background |
| `--pass-ink` | `oklch(0.24 0.02 255)` | text |
| `--pass-blue` | `oklch(52% 0.17 255)` | accent: plane, chair, chosen seat, hover border |
| `--pass-radius` | `20px` | card radius |
| `--pass-notch` | `11px` | notch radius |
| `--pass-notch-y` | `86px` | notch distance from the top |
| `--pass-font` | `system-ui, -apple-system, 'Segoe UI', sans-serif` | font stack |
| `--pass-trigger-bg` | `oklch(1 0 0)` | trigger background |
| `--pass-trigger-border` | `oklch(0.24 0.02 255 / 0.35)` | dashed trigger border |
| `--pass-picker-bg` | `oklch(0.99 0.004 240)` | seat map background |
| `--pass-picker-border` | `oklch(0.24 0.02 255 / 0.12)` | seat map border |
| `--pass-picker-shadow` | `oklch(0.1 0.03 255 / 0.35) 0 18px 40px` | seat map shadow |
| `--pass-seat-bg` | `oklch(0.91 0.04 245)` | free seat |
| `--pass-seat-hover` | `oklch(0.82 0.08 245)` | hovered seat |
| `--pass-seat-exit` | `oklch(0.91 0.07 160)` | exit-row seat |
| `--pass-seat-taken-a`, `--pass-seat-taken-b` | `oklch(0.88 0.005 240)`, `oklch(0.93 0.005 240)` | hatch stripes |
| `--pass-seat-ink` | `oklch(1 0 0)` | text on the chosen seat |
| `--pass-ease` | `cubic-bezier(0.2, 0.7, 0.3, 1)` | curve of the facts fade |

## Browser support

`appearance: base-select`, `::picker(select)`, `<selectedcontent>` and `sibling-index()` are Chromium (Chrome and Edge 135+, sibling-index 138+). Other browsers get a styled native select: the card, route and facts look the same, the seat list is the browser's own.

## Assets

| File | Origin | Licence |
|---|---|---|
| `assets/plane.svg` | drawn in the source pen (inline SVG), https://codepen.io/Maseone/pen/01a22332-7bc9-7302-aea6-b860cb87e6f9 | not stated |
| `assets/chair.svg` | drawn in the source pen (inline SVG), same URL | not stated |

No fonts: the card uses the system UI font.

## Credit

Design and idea: Pavel Troshkin (@troshkin_pavel), "select with Reactive CSS" on CodePen. The code here is an own React implementation.
