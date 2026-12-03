# Prompt: build the "Meeting rooms" card

Build a React 19 + TypeScript + Tailwind 4 client component `MeetingRooms` in `components/forms/select/meeting-rooms/`: a blue blueprint-grid card with a room `<select>` restyled with the customizable select (`appearance: base-select`). Open, the options are rooms on a floor plan; busy rooms are hatched and disabled.

## Files and assets

`index.tsx`, `meeting-rooms.css` (imported from index.tsx), `demo.tsx`, `meta.ts`. No asset files: the grid and the hatching are CSS gradients, the control arrow is the character U+25BE. System fonts only.

## Look (measured)

Card: relative, padding 20, radius 20, color `oklch(0.97 0.01 255)`, font 400 15px/1.5 system-ui, shadow `oklch(0 0 0/.05) 0 1px 2px, oklch(.3 .03 60/.1) 0 14px 34px`, background (top to bottom): `linear-gradient(oklch(1 0 0/.07) 1px, transparent 1px) 0 0/16px 16px`, `linear-gradient(90deg, oklch(1 0 0/.07) 1px, transparent 1px) 0 0/16px 16px`, `oklch(0.37 0.1 255)`. Header margin-bottom 12; h2 "Meeting rooms" 17px/650/-0.01em; sub "Third floor · bookings are made up" 13px opacity .75.

Select (closed): `display:flex; align-items:center; width:100%; min-height:44px; padding:10px 12px; border:1px solid oklch(1 0 0/.35); border-radius:10px; background:oklch(1 0 0/.08)`; hover bg `oklch(1 0 0/.14)`; focus-visible outline 2px solid near-white, offset 2. `button{display:contents}`. `::picker-icon { content:"▾"; margin-inline-start:auto; opacity:.7 }`. `selectedcontent`: flex, align baseline, gap 10, flex 1; room name `b` weight 700; seats 12px opacity .7; status 11px/600 `oklch(0.84 0.15 150)`, margin-inline-start auto, padding-inline-end 10.

Picker: `appearance: base-select`; width `min(340px, 100vw - 24px)`; height 230; margin-block 10; padding 0; overflow visible; border 3px solid `oklch(0.97 0.01 255/.9)`; radius 4; background: two 12px grid gradients (alpha .07) over `oklch(0.33 0.1 255)`; color same light; font 400 12px/1.2 system-ui; shadow `oklch(0.1 0.05 255/.45) 0 22px 46px`. Closed: `clip-path: inset(50% round 4px); scale:.9; opacity:0`. `select:open::picker(select)` (not `::picker(select):popover-open`): `clip-path: inset(-90px round 4px); scale:1; opacity:1`. Transition: clip-path 440ms `cubic-bezier(0.2,0.9,0.25,1)`, scale 440ms same, opacity 200ms, display 440ms allow-discrete, overlay 440ms allow-discrete; plus `@starting-style` with the closed values.

Room option: `position:absolute; left/top/width/height` from custom properties as percent of the picker; `display:grid; align-content:start; gap:2px; padding:8px 9px; border:1.5px solid oklch(0.97 0.01 255/.55); background:none; transition:background-color 150ms`. Name 13px/700; seats opacity .7; status `margin-block-start:auto; text-wrap:balance`. Hover/focus-visible (not disabled): bg `oklch(1 0 0/.12)`. Disabled: `repeating-linear-gradient(-45deg, oklch(0.7 0.17 25/.22) 0 6px, transparent 6px 12px)`, cursor not-allowed, status color `oklch(0.8 0.14 25)`. Checked (and checked hover/focus): bg `oklch(0.82 0.15 72/.92)`, color `oklch(0.2 0.03 60)`, status `oklch(0.32 0.1 150)`. Option padding reset to 0 first, `::checkmark` hidden. Entrance while open: `room-in 320ms cubic-bezier(0.2,0.9,0.3,1) backwards` with delay `0.12s + 0.04s * index` (use an index custom property, no `sibling-index()`), keyframes from opacity 0, scale .92.

Rooms (id, label, seats, box x/y/w/h %): harbour "Harbour" 12 (0,0,38,46); atlas "Atlas" 8 (38,0,30,46); juniper "Juniper" 4 (68,0,32,46); loft "Loft" 6 (0,62,34,38) default selected; booth1 "Booth 1" 1 (34,62,22,38); booth2 "Booth 2" 1 (56,62,22,38). Seats text "N seats" ("1 seat" for one). Option markup: `<b>Name</b> <span>seats</span> <span>status</span>`.

Legend: `<p>` flex, centred, gap 6, margin-top 12, 12px, opacity .8: 8px round dot `oklch(0.8 0.16 150)`, "free", 8px dot `oklch(0.7 0.17 25)` with margin-inline-start 10, "busy, cannot be booked".

## Install and data

`pnpm add @reactivecss/core` (0.10.0). Add `components/forms/select/_shared/reactive-runtime.tsx`: a `'use client'` component with a module flag, `useEffect(() => { if (!started) { started = true; void import('@reactivecss/core').then((m) => m.start()); } }, [])`, returning null. Render `<ReactiveRuntime />` and `<style>{buildReactiveCss(rooms)}</style>` inside the card. Rules live in a TS string (`reactive.ts`), never a .css import; do not minify.

Props (no sample content in index.tsx): `title`, `subtitle?`, `rooms: Room[]`, `seatUnit: { one; other }`, `legend: { free; busy }`, `defaultRoom`, `selectLabel?` (default Room), `name?`, `onChange?(id)`. `Room = { id; name; seats; box: { x; y; w; h }; slots: RoomSlot[] }`, `RoomSlot = { from?; to?; busy; label; until?: { hoursAhead; minute } }` (minutes of the hour, windows repeat hourly). Test data in demo.tsx: Harbour (12, busy whole hour, until +1h :00), Atlas (8, busy to :30 until :30, then free until +1h :00), Juniper (4, free to :30 until :30, then busy until +1h :00), Loft (6, "Free for the day"), Booth 1 (1, free until +2h :00), Booth 2 (1, busy to :15 until :45, then free until +1h :45); boxes: Harbour 0,0,38,46; Atlas 38,0,30,46; Juniper 68,0,32,46; Loft 0,62,34,38; Booth 1 34,62,22,38; Booth 2 56,62,22,38; title "Meeting rooms", subtitle "Third floor · bookings are made up", legend "free" / "busy, cannot be booked".

## Behaviour

The select is uncontrolled (`defaultValue`). Each option: `<b nm>name</b> <span cap>N seat(s)</span> <span st data-room=id></span>` (status span empty). Reactive rules, generated per room id:

```css
[data-meeting-rooms] {
    --rooms-now: live(time(), 10s);
    --rooms-m: format(--rooms-now, "m");
}
/* per slot */
[data-meeting-rooms]:when(--rooms-m >= FROM and --rooms-m < TO) [data-part='st'][data-room='ID'] {
    text: format(--rooms-now + HOURS*3600s, "'LABEL 'HH':MM'");  /* no until: text: "LABEL"; hoursAhead 0: no "+ ..." */
}
/* per room with a busy slot */
[data-meeting-rooms] [data-part='plan'] option[value='ID'] {
    --attr-disabled: when((BUSY1) or (BUSY2), true, false);
}
```

Escape `'` as `''` inside the date pattern. Busy options are disabled (hatched, not pickable). Small React code that stays: the hydration switch for `<button><selectedcontent/></button>` (`useSyncExternalStore(() => () => {}, () => true, () => false)`, `createElement('selectedcontent')`).

## Tokens (public CSS variables, default = value above)

`--meeting-rooms-bg`, `-fg`, `-grid`, `-free`, `-free-text`, `-busy`, `-busy-text`, `-plan-bg`, `-plan-line`, `-room-line`, `-pick-bg`, `-pick-fg`, `-pick-text`, `-radius` (20px), `-padding` (20px), `-font`, `-open-duration` (440ms), `-open-ease`. Implement as internal vars `--mr-x: var(--meeting-rooms-x, default)`.

## Browser support and fallback

Chromium 135+. Elsewhere a native select (min height 44px) with the room text in one line; busy rooms still disabled.

## Accessibility

Native select, `aria-label="Room"`, disabled options for busy rooms, status as text not colour only, focus ring, `prefers-reduced-motion` (no picker transition, no room entrance), `forced-colors` (checked Highlight/HighlightText, disabled GrayText, card border).

## Verify

1. Closed card vs reference: blueprint grid, Loft selected, status right-aligned in green.
2. Open: plan reveals from the centre (clip-path), rooms pop in order, Harbour/Atlas/Booth 2 hatched when busy, Loft amber.
3. Disabled rooms cannot be clicked or reached with arrows; free ones can; picked room updates the closed state.
4. Status times equal the rules for the current time; change the system minute across 30/15 to see flips.
5. Keyboard: Tab, arrows, Enter, Esc, visible focus.
6. 375px: picker width `100vw - 24px`, nothing clipped.
7. Reduced motion, forced colors. Server HTML is a plain select.
