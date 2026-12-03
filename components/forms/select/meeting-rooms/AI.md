# AI spec: MeetingRooms

Files: `index.tsx`, `reactive.ts`, (client), `meeting-rooms.css`, `demo.tsx`, `meta.ts`. No asset files (CSS gradients, text arrow).

## Anatomy

```
article[data-meeting-rooms]          blueprint card
  header[data-part=head]             h2 + p[data-part=sub]
  select[data-part=plan]             base-select
    button > selectedcontent         (after hydration) clone of the chosen option
    option x6 (value = room id)      b[nm] + span[cap] + span[st][data-room]
  p[data-part=legend]                dot free, "free", dot busy, "busy, cannot be booked"
```

## Measured values

Card: padding 20, radius 20, color `oklch(0.97 0.01 255)`, background three layers: `linear-gradient(oklch(1 0 0/.07) 1px, transparent 1px) 0 0/16px 16px`, the same at 90deg, `oklch(0.37 0.1 255)`. Shadow `oklch(0 0 0/.05) 0 1px 2px, oklch(.3 .03 60/.1) 0 14px 34px`. h2 17px/650, sub 13px opacity .75.

Closed select: flex, centred, width 100%, padding 10px 12px (min height 44), border 1px `oklch(1 0 0/.35)`, radius 10, bg `oklch(1 0 0/.08)`, hover bg `.14`, focus-visible outline 2px white-ish offset 2. Picker icon: "▾", margin-inline-start auto, opacity .7. selectedcontent: flex, baseline, gap 10; `nm` 700; `cap` 12px opacity .7; `st` margin-left auto, padding-right 10, 11px/600, color `oklch(0.84 0.15 150)`.

Picker (floor plan): width `min(340px, 100vw - 24px)`, height 230, margin-block 10, padding 0, overflow visible, border 3px `oklch(0.97 0.01 255/.9)`, radius 4, background grid 12px (same alpha .07) over `oklch(0.33 0.1 255)`, font 400 12px/1.2 system-ui, shadow `oklch(0.1 0.05 255/.45) 0 22px 46px`. Closed: `clip-path: inset(50% round 4px)`, scale .9, opacity 0. Open (`select:open::picker(select)`): `clip-path: inset(-90px round 4px)`, scale 1, opacity 1. Transition: clip-path and scale 440ms `cubic-bezier(0.2,0.9,0.25,1)`, opacity 200ms, display/overlay 440ms allow-discrete; `@starting-style` with closed values.

Room option: absolute, left/top/width/height from `--meeting-rooms-x/-y/-w/-h`, grid, align-content start, gap 2, padding 8px 9px, border 1.5px `oklch(0.97 0.01 255/.55)`, transparent, bg transition 150ms. `nm` 13px/700, `cap` opacity .7, `st` margin-top auto, text-wrap balance. Hover/focus (not disabled): bg `oklch(1 0 0/.12)`. Disabled: `repeating-linear-gradient(-45deg, oklch(0.7 0.17 25/.22) 0 6px, transparent 6px 12px)`, cursor not-allowed, `st` color `oklch(0.8 0.14 25)`. Checked (also hovered/focused): bg `oklch(0.82 0.15 72/.92)`, color `oklch(0.2 0.03 60)`, `st` `oklch(0.32 0.1 150)`.

Open animation per room: `room-in 320ms cubic-bezier(0.2,0.9,0.3,1) backwards`, delay `0.12s + 0.04s * i` (i = room index 0..5 in `--meeting-rooms-i`), from opacity 0, scale .92.

Legend: flex, gap 6, margin-top 12, 12px, opacity .8. Dots 8px circles: free `oklch(0.8 0.16 150)`, busy `oklch(0.7 0.17 25)` with margin-inline-start 10.

## Component and test data

Component: layout, floor-plan picker, tokens, behaviour. Test data: room names, seats, boxes, booking windows, title, subtitle, unit and legend words. All arrive as props (`rooms: Room[]`, `seatUnit`, `legend`, `title`, `subtitle`, `defaultRoom`); `index.tsx` has no sample content. Types: see README.

## Reactive CSS (reactive.ts, runtime `@reactivecss/core@0.10.0`)

`buildReactiveCss(rooms)` returns one string rendered as `<style>` next to `<ReactiveRuntime />`. State sits on `[data-meeting-rooms]`.

| Piece | Reactive feature |
| --- | --- |
| `--rooms-now` clock | `live(time(), 10s)` |
| `--rooms-m` minute of the hour | `format(--rooms-now, "m")` (derived state) |
| status text per slot | `:when(--rooms-m >= from and --rooms-m < to) [data-room='id'] { text: ... }`; with `until`: `format(--rooms-now + 3600s, "'Busy until 'HH':00'")`, else a static string |
| busy room disabled | `option[value='id'] { --attr-disabled: when(<busy windows joined by or>, true, false) }` |

Plain CSS: everything visual, including the hatched look on `option:disabled`.
Still React: the `<button><selectedcontent>` hydration switch only. Removed: the old "busy selection jumps to the first free room" logic (it needed React state). Status spans are empty in server HTML; the runtime fills them. Spans inside the `selectedcontent` clone match the same selectors.

## A11y contract

Real `<select aria-label="Room">`; busy rooms are `disabled` options so keyboard and AT skip them. Option text reads as "Name N seats Status". Status is text as well as hatching and colour, never colour alone. The dots in the legend are decorative (`aria-hidden`), the legend text carries the meaning. Focus ring 2px. Forced-colors: checked option Highlight, disabled GrayText. Reduced motion: no clip/scale/opacity transition, no room entrance. Closed control is 44px tall. Room boxes on the plan are at least 22% x 38% (about 73x87px) so touch targets exceed 44px.

## SEO / GEO / optimisation

Text only, semantic heading, no images, no layout shift (plan is a popover). Small client island, no dependency, one 10 s interval while mounted. For GEO a `Place`/`Room` JSON-LD hook may be added by the host page, not here.

## Edge cases

Selected room turns busy: falls back to first free. Everything busy: value stays as picked. Viewport under 364px: picker width follows `100vw - 24px`. Browsers without base-select: native select, text on one line.

## Do not change

Room boxes (they tile the plan exactly), `block-size: 230px` of the picker, the `disabled` mechanism for busy rooms.

## Tokens (public CSS variables)

`--meeting-rooms-bg`, `-fg`, `-grid`, `-free`, `-free-text`, `-busy`, `-busy-text`, `-plan-bg`, `-plan-line`, `-room-line`, `-pick-bg`, `-pick-fg`, `-pick-text`, `-radius`, `-padding`, `-font`, `-open-duration`, `-open-ease`. Defaults are the measured values above.

## Extra-functionality variations (documented, not built)

- Real availability: pass `rooms` with `{ id, name, seats, box, busyUntil, freeUntil }` from an API.
- Time slot select next to the room select; busy depends on the slot.
- Capacity filter that hides or dims rooms below N seats.
- Multi-floor tabs inside the picker.
- Booking confirmation toast on change.
