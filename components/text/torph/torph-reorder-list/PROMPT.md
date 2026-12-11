# Prompt: Reorder list with a morphing position number

Build `ReorderList` (React, TypeScript, Tailwind project tokens, `'use client'`) using `torph@0.2.0`, `motion@12.23.12` and `web-haptics@0.0.6`. Do not re-create the morph or the drag.

1. `pnpm add torph@0.2.0 motion@12.23.12 web-haptics@0.0.6`. Use `Reorder` and `arc` from `motion/react`, `TextMorph` from `torph/react`, `useWebHaptics` from `web-haptics/react`.
2. State: `order` (ids), `pivot`, `dragging`, `carried`, `taken`. `Reorder.Group as="ul" axis="y" values={order}`. `onReorder` sets pivot to the dragged id's new slot, sets order, fires haptic `selection`.
3. Row (`Reorder.Item`, tabIndex 0, min height 44 px, padding 0 14 px, gap 12 px, sunken surface, panel radius, opaque, `touch-action: none`, grab cursor): morphing slot number (accent, 14 px semibold, tabular), label (flex 1, 14 px medium), grip of three 1 px bars (12 x 8 px, muted, aria-hidden). Label: `"<name>, position <n> of <total>"`, `aria-roledescription="sortable item"`.
4. Transition per row: spring stiffness 520 damping 34 (stiffness 210 damping 26 for the carried row); `delay` 0 for the dragged or carried row, else `abs(slot - pivot) * 0.025` s; `path: arc({ strength: 2 })`; opacity duration 0.22; scale spring 420/30; boxShadow duration 0.22; x duration 0.55 easeInOut times [0, 0.5, 1] delay 0.26.
5. Animate: carried row scale 1.03, shadow up, `x: [0, 16, 0]`; other rows opacity 0.4 while a row is carried. `whileDrag`: scale 1.03, zIndex 2, shadow up.
6. Idle mime: every 2600 ms take a `[from, to]` pair (modulo list length) from `[[4,0],[1,3],[0,2],[3,1],[2,4]]`, set `carried`, after 260 ms move it (set pivot and order), after 960 ms clear `carried`. Stop for good when the user drags, presses an arrow key or reduced motion is on.
7. Keyboard: arrow up and down move the focused row one slot, fire haptic `selection`, stop the mime.
8. Props: items, autoPlay, className. Own variables `--torph-reorder-list-*`.
9. Demo (test data): "Ambient loops", "Field recordings", "Tape hiss" in a raised panel.

Use only project tokens. No default Tailwind palette.

## Verification
- Mime runs: a row lifts, others dim, it bows and lands, numbers morph, rows ripple.
- Dragging a row swaps numbers; the mime stops. Arrow keys move the focused row.
- Reduced motion: no mime. 375 px: no overflow, rows at least 44 px.

## Shared files

Also create these helper files, because the component imports them (do not inline copies):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
