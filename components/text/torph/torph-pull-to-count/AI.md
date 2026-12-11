# Torph: pull to count, AI spec

## What this is
A wrapper over `torph@0.2.0` (`TextMorph`) and `web-haptics@0.0.6`. Do not rebuild the morph. Source example: "PullToCount" on https://torph.lochie.me/examples.

## Anatomy
- Root `div[data-torph-pull-to-count]` with `[data-part=track]` (56 px high): `[data-part=rail]` (4 px line with `[data-part=notch]` at the middle) and `[data-part=chip]` (`role="spinbutton"`, `tabIndex 0`) holding `[data-part=value]` with the `TextMorph`.
- A small fixed-step loop (`useMotionLoop`, from `components/text/_shared/use-motion-loop.ts`) steps at 60 Hz and parks when still. State lives in a ref: `offset`, `vel`, `grabbed`, `from`, `count`, `value`.
- Pointer down: capture, `grabbed = true`. Move: `offset = 74 * tanh(raw / 74)`. While grabbed each step adds `sign(pull) * pull^2 * 30 / 60` to `count` (clamped). Release: spring `vel = (vel - offset * 0.3) * 0.55`.
- Paint: `translateX(offset) scale(1 + t * 0.22, 1 - t * 0.13)`; when the rounded count changes, set state, call `onChange`, haptic `selection`.
- Display: minus sign is U+2212.

## Test data vs component
Component: layout, style, physics, typed props. Test data in `demo.tsx` only: the label.

## States
Rest, dragging (squashed, counting), springing back, mount nudge (34 px wobble without counting).

## Accessibility
Chip is a `spinbutton` with `aria-valuemin`, `aria-valuemax`, `aria-valuenow` and a label. Keyboard: arrows 1, page keys 25. Torph keeps an accessible copy of the text. Visible focus ring. Chip is at least 44 px. Pointer events with `touch-action: none` and pointer capture. Reduced motion: no mount nudge, no spring (offset snaps to 0), Torph skips its morph. The count only changes while dragging or on keys, so drag is not the only path.

## SEO and GEO
The value is real text in the DOM. This is a control, not content; nothing to index.

## Animation
Morph: library. Chip: `transform` only, written from the loop, no React render per frame. Loop parks when at rest. Haptics only on value change.

## Tokens
Project: `color-border`, `color-muted`, `color-accent`, `color-accent-foreground`, `color-foreground`, `radius-pill`, `radius-panel`, `font-sans`, `font-weight-semibold`.
Own variables: `--torph-pull-to-count-max-width` (20rem), `--torph-pull-to-count-rail-bg`, `--torph-pull-to-count-notch-bg`, `--torph-pull-to-count-chip-radius`, `--torph-pull-to-count-chip-bg`, `--torph-pull-to-count-chip-color`, `--torph-pull-to-count-focus`, `--torph-pull-to-count-font-size` (1.5rem).

## Optimization
One client island. State in refs, React state only for the displayed number. `requestAnimationFrame` stops when still.

## Variations (document only)
- Controlled value: lift `value` into a prop and call `onChange` only.
- Vertical pull: swap `clientX` and `translateX` for the y axis.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
- `components/text/_shared/use-motion-loop.ts`: `useMotionLoop(setup)`, `FRAME` (1000 / 60) and the `Motion` type (`{ step(): boolean; paint(): void }`): a fixed-step requestAnimationFrame loop that sleeps when `step` returns false and returns a function that wakes it.
- `components/text/_shared/math.ts`: `clamp(value, min, max)`.
