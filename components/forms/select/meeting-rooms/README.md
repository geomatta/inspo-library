# Meeting rooms

A room picker on a blueprint-grid blue card. It is a real `<select>`; when open, the options become rooms on a floor plan. Busy rooms are hatched and cannot be picked. Free and busy times are made up from the clock.

## Features

- Native select restyled with the customizable select (`appearance: base-select`, `::picker(select)`, `<button><selectedcontent>`).
- Floor-plan picker: six rooms placed by percent boxes, blueprint grid, white frame; opens with a clip-path reveal and scale; rooms pop in one after another.
- Closed state shows name, seats and status ("Free for the day").
- Busy rooms are `disabled` options (hatched red, status text in red, not selectable by mouse or keyboard); a picked room that turns busy is replaced by the first free one.
- Free/busy text follows the real time (updates each minute).
- Legend line under the control. `prefers-reduced-motion` and `forced-colors` handled.

## Install and use

Needs the Reactive CSS runtime (MIT):

```bash
pnpm add @reactivecss/core
```

1. Copy `../_shared/reactive-runtime.tsx` (or inline it). It is a client component that calls `start()` from `@reactivecss/core` once.
2. The component renders `<ReactiveRuntime />` and `<style>{reactiveCss}</style>` inside its root. Keep the rules in a TS string (`reactive.ts`), not in a `.css` file: a CSS pipeline can drop or reject `:on()` and `:when()`. Do not minify them (empty rules must stay).
3. Pass your own data as props (below). The component holds no sample content.
4. A busy room is disabled by a rule; there is no React clock. A room that becomes busy while selected stays shown, so pick a free `defaultRoom`.

## Component and test data

- Component: the card, the select, the floor-plan picker, the hatched busy look, the open animation, and the rules that turn the clock into status text and `disabled`.
- Test data (only in `demo.tsx`): the six rooms (names, seats, plan boxes, made-up booking windows), the title, subtitle, "seat/seats" and the legend words.

## Props

| Prop | Type | Default |
| --- | --- | --- |
| `title` | `string` | required |
| `subtitle` | `string` | |
| `rooms` | `Room[]` | required |
| `seatUnit` | `{ one: string; other: string }` | required |
| `legend` | `{ free: string; busy: string }` | required |
| `defaultRoom` | `string` (a room id, should be free now) | required |
| `selectLabel` | `string`, accessible name | `Room` |
| `name` | `string`, form field name | |
| `onChange` | `(roomId: string) => void` | |

```ts
type RoomSlot = {
    from?: number; // minute of the hour, default 0
    to?: number; // default 60
    busy: boolean;
    label: string; // "Busy until"
    until?: { hoursAhead: number; minute: number }; // adds the time: "Busy until 12:00"
};
type Room = {
    id: string;
    name: string;
    seats: number;
    box: { x: number; y: number; w: number; h: number }; // percent of the picker
    slots: RoomSlot[]; // windows repeat every hour
};
```

```tsx
<MeetingRooms
    title="Meeting rooms"
    rooms={[
        {
            id: 'atlas',
            name: 'Atlas',
            seats: 8,
            box: { x: 38, y: 0, w: 30, h: 46 },
            slots: [
                { to: 30, busy: true, label: 'Busy until', until: { hoursAhead: 0, minute: 30 } },
                { from: 30, busy: false, label: 'Free until', until: { hoursAhead: 1, minute: 0 } },
            ],
        },
    ]}
    seatUnit={{ one: 'seat', other: 'seats' }}
    legend={{ free: 'free', busy: 'busy, cannot be booked' }}
    defaultRoom="atlas"
/>
```

`reactive.ts` builds the per-room Reactive CSS rules from `rooms` (`buildReactiveCss`). Ids may use letters, digits, `-` and `_` only; labels must not contain a backslash or double quote.

## Customising

| Variable | Default |
| --- | --- |
| `--meeting-rooms-bg` | `oklch(0.37 0.1 255)` |
| `--meeting-rooms-fg` | `oklch(0.97 0.01 255)` |
| `--meeting-rooms-grid` | `oklch(1 0 0 / 0.07)` |
| `--meeting-rooms-free` / `-free-text` | `oklch(0.8 0.16 150)` / `oklch(0.84 0.15 150)` |
| `--meeting-rooms-busy` / `-busy-text` | `oklch(0.7 0.17 25)` / `oklch(0.8 0.14 25)` |
| `--meeting-rooms-plan-bg` | `oklch(0.33 0.1 255)` |
| `--meeting-rooms-plan-line` | `oklch(0.97 0.01 255 / 0.9)` |
| `--meeting-rooms-room-line` | `oklch(0.97 0.01 255 / 0.55)` |
| `--meeting-rooms-pick-bg` / `-pick-fg` / `-pick-text` | `oklch(0.82 0.15 72 / 0.92)` / `oklch(0.2 0.03 60)` / `oklch(0.32 0.1 150)` |
| `--meeting-rooms-radius` | `20px` |
| `--meeting-rooms-padding` | `20px` |
| `--meeting-rooms-font` | `system-ui, -apple-system, 'Segoe UI', sans-serif` |
| `--meeting-rooms-open-duration` | `440ms` |
| `--meeting-rooms-open-ease` | `cubic-bezier(0.2, 0.9, 0.25, 1)` |

## Browser support

`appearance: base-select` (Chromium 135+). Elsewhere a native select with the room text in one line; busy rooms are still disabled.

## Assets

None as files: the blueprint grid and the hatching are CSS gradients, the arrow in the control is the text character U+25BE. Fonts: system fonts only.

## Credit

Inspired by [select with Reactive CSS](https://codepen.io/Maseone/pen/01a22332-7bc9-7302-aea6-b860cb87e6f9) on CodePen, author credit on the page: @troshkin_pavel. The pen states no licence: this is an own implementation; no code was copied.
