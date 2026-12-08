# `<select>` with Reactive CSS

- URL: https://codepen.io/Maseone/pen/01a22332-7bc9-7302-aea6-b860cb87e6f9
- Added: 2026-12-03
- Kind: component, demo
- Field: tech, design
- Purpose: inspiration, buildable
- Topic: interaction, a11y, layout, motion, mobile
- Tech tags: customizable-select, reactive-css, css-@property, css-@layer, vanilla
- License: not stated on the pen. Credit on the page: @troshkin_pavel. Pen owner on CodePen: Maseone. The CSS helper is `@reactivecss/core` 0.10.0 (reactivecss.com).

## What it is

A page of fifteen drop-downs, each a real `<select>` styled with the customizable select (`appearance: base-select`). They sit in four groups: Live (alarm dial, meeting-room floor plan, shop-sign lettering), Everyday (plans, who is awake, profile colour, this week, remind me, sketch, order), Effects (terminal, wallpaper, pass) and Shapes (rate your stay, book a table with a seat map). Each card shows a different idea: a select that follows the clock, reacts to what you type, opens with an effect, or lays its options out as something else (a dial, a floor plan, a seat map, a week).

## Why it is good

- Keyboard, forms and screen readers behave as with any select, because the element is still a native `<select>`.
- The options are fully designed content (colour, status, seats, price, drum-roll effects), not plain text rows.
- Small handwritten hints ("tap the hour", "type your own") teach the interaction without a tutorial.
- One shared `.select` base with per-card variants, wrapped in `@layer base, reactive`, keeps the 15 variants consistent.

## Technique

- `@supports (appearance: base-select)` turns on `appearance: base-select` for the select and its `::picker(select)`. The select carries a `<button><selectedcontent>` child so the closed state mirrors the chosen option.
- Reactive CSS (`@reactivecss/core`) feeds live values to CSS: it sets `--anow`, `--anh`, `--anm` (time) on the card and `data-rcss-*` attributes, and CSS custom properties like `--rcss-s1` drive the visuals. Changed values play animations such as `sel-hop` (320 ms, `cubic-bezier(0.2, 0.7, 0.3, 1)`).
- `@property` registers typed variables (`--night` number, `--accent` colour) so they can animate.
- Keyframes per effect: `drum` (rotate on X, fade), `wipe` (clip-path reveal), `unfold`.
- A `prefers-reduced-motion` rule exists in the stylesheet.

## When to use it

- Forms where a select should show rich options (status, price, availability, preview).
- A native-first custom select that must stay accessible.
- Needs a fallback: browsers without `base-select` show a normal select.

## Related

- None yet.

## Linked component

Fifteen instances, one per card, each built with `@reactivecss/core` and a typed data API (sample content only in `demo.tsx`). Each has a `reference/compare.md`.

- Live: `components/forms/select/alarm-dial`, `meeting-rooms`, `shop-sign`
- Everyday: `plans`, `whos-awake`, `profile-colour`, `week-tasks`, `remind-me`, `sketch-tools`, `order-summary`
- Effects: `terminal`, `wallpaper`, `pass`
- Shapes: `stay-rating`, `table-booking`

Shared: `components/forms/select/_shared/reactive-runtime.tsx` (starts the runtime) and `_assets/fonts` (Google Fonts, SIL OFL).
