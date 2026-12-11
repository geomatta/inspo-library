# Torph: spin dial, AI spec

## What this is
A wrapper over `torph@0.2.0` (`TextMorph` from `torph/react`) and `web-haptics@0.0.6`. Do not rebuild the morph. Source demo: "SpinDial" on https://torph.lochie.me/examples, rendered with `ease={{ stiffness: 150, damping: 19, mass: 1.2 }}`. No plugin.

## Anatomy
- Root `div[data-torph="spin-dial"]` with one `[data-part="dial"]` (`role="slider"`, `tabIndex 0`, 144 px circle, `touch-action: none`) holding `face` (aria-hidden, rotated by the loop: conic-gradient ticks every 6 deg masked to a ring, plus a marker dot) and `value` (wraps `TextMorph`).
- `index.tsx` (`'use client'`): fixed-step motion loop (parks when settled), pointer capture, key handler.
- Physics: 7 deg per unit, range `0..max` (span `max * 7` deg). Friction `0.955` per step while speed is above `1.2`. Past either end the angle clamps and velocity is multiplied by `-0.4`. Below `1.2` it homes to the nearest notch (stiffness `0.22`, damping `0.6`). Pointer drag adds the shortest angle delta; release velocity is `vel * 0.6 + delta * 0.4`. Intro flick: `26` deg per frame once on mount.
- Haptic `selection` fires per notch while grabbed or slower than the detent speed.

## Test data vs component
Component: layout, style, physics, props. Test data in `demo.tsx` only: the label "Goal" and the spring `{ stiffness: 150, damping: 19, mass: 1.2 }` (the component default is Torph's own ease).

## States
Intro spin-down, rest on a notch, grabbed, coasting, reduced motion (no intro flick, angle snaps to a notch).

## Accessibility
`role="slider"` with `aria-label`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, `aria-valuetext` (formatted). Keys: arrows change by 1, page up and down by 25. Visible focus ring through `:focus-visible`. The dial is 144 px, far above the 44 px target. Drag is not the only way in (keyboard works). Torph keeps the text as real text in the DOM and hides its animated layers from assistive tech; the ticks are aria-hidden. Reduced motion: no intro flick, no coasting. Forced colours: border and a highlighted marker.

## SEO and GEO
The value is plain text in the DOM. Use a descriptive `label`.

## Animation
Morph: Torph (spring passed through `ease`). Dial: `transform: rotate` only, written per frame from the loop; React state changes only when the rounded value changes. Loop parks when settled.

## Tokens
Project: `color-surface-sunken`, `color-border`, `color-muted`, `color-accent`, `color-foreground`, `radius-round`, `font-sans`, `font-weight-semibold`.
Own variables: `--torph-spin-dial-size` (9rem), `-bg`, `-edge`, `-tick`, `-marker`, `-text`, `-focus`, `-value-size` (1.75rem).

## Optimization
One client island. `rAF` loop only while moving. Extra dependencies: `torph`, `web-haptics`.

## Variations (document only)
- The source file also has a "PullToCount" chip (drag a chip sideways to count); not part of this instance.
- Other ranges or formats: pass `max` and `format`.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
- `components/text/_shared/use-motion-loop.ts`: `useMotionLoop(setup)`, `FRAME` (1000 / 60) and the `Motion` type (`{ step(): boolean; paint(): void }`): a fixed-step requestAnimationFrame loop that sleeps when `step` returns false and returns a function that wakes it.
- `components/text/_shared/math.ts`: `clamp(value, min, max)`.
