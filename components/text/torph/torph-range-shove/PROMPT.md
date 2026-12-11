# Prompt: Torph range shove (React/Next.js)

Build a `RangeShove` React component: a two-thumb range slider with a value bubble on each thumb. When the thumbs get close, the bubbles squash and lean apart so they never overlap. Digits morph with the real library `torph`, not your own morph.

1. Install `torph@0.2.0` (MIT, Lochie Axon) and `web-haptics@0.0.6`.
2. `'use client'`. Props: `initial: { lo, hi }`, `max = 100`, `gap = 8`, `format = v => '$' + v`, `minLabel`, `maxLabel`, `onChange`, `className`.
3. DOM: same parts as a single bubble slider (track 6 px pill, accent `fill` with `transform-origin: left`, 18 px `thumb`, `bubble` with padding 6px 12px, radius 14 px, `corner-shape: superellipse(1.25)`, `bottom: 1.25rem`, `transform-origin: 50% calc(100% + 9px)`, tail `::after` 16 px square rotated 45deg, `scaleX(0.72)`, `z-index -1`, `<TextMorph>{format(v)}</TextMorph>` at 22 px). Two native `input type="range"`: lo has `min 0, max = max - gap`, hi has `min = gap, max`. Both opacity 0, 44 px tall, thumb 18 px, `pointer-events: none` on the input and `auto` on its thumb. Two anchors, each `translateX(thumbX)`.
4. Constraints: lo input value `min(next, hi - gap)`, hi input value `max(next, lo + gap)`. Call `trigger('selection')` (`useWebHaptics`) and `onChange` only when the bounded range changed.
5. Physics, fixed 60 Hz step in a rAF loop that parks when settled. Per thumb a bob `{x, lag, vel}`: `vel = (vel + (x - lag) * 0.16) * 0.67; lag += vel`; tilt `28 * tanh((lag - x) / 30)` deg; stretch `min(|vel| * 0.006, 0.13)`; transform `translateX(-50%) rotate(tilt) scale((1 - stretch * 0.7) * (1 - squash), 1 + stretch)`.
6. Shove: `need = (loWidth + hiWidth) / 2 + 10`, `target = max(0, need - (hi.x - lo.x)) / need`, spring `v = (v + (target - s) * 0.2) * 0.62; s += v`. `squash = clamp(s, 0, 1) * 0.16`. Model each bubble as a rounded rectangle (radius 14, pivot at the tail tip 9 px below, box scaled by stretch and squash). If the gap between the two bodies (closest approach, minus 2 * radius, negative on overlap, separating-axis test) is under 2 px, bisect 12 times on `lean` in 0..90 deg: lo leans `tilt - lean`, hi `tilt + lean`. Bubble sizes come from a ResizeObserver (border box), not per-frame reads.
7. ResizeObserver on the track resets `lag = x`, `vel = 0`. Reduced motion: no lag, no swing.
8. Demo (test data only): `initial {32, 68}`, labels "Minimum price" and "Maximum price", raised surface card.

## Verification
- Drag one thumb toward the other: the bubbles squash and tilt apart, never overlap; the gap stays 8 units.
- Digits morph on both bubbles. Keyboard arrows move the focused thumb and show a focus ring on it.
- Grab the lower thumb when both are near the right end: it still moves (inputs pass pointer events through).
- Resize: no swing. Reduced motion: still. 375 px: bubbles stay inside the card. No console errors.

## Shared files

Also create these helper files, because the component imports them (do not inline copies):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
- `components/text/_shared/use-motion-loop.ts`: `useMotionLoop(setup)`, `FRAME` (1000 / 60) and the `Motion` type (`{ step(): boolean; paint(): void }`): a fixed-step requestAnimationFrame loop that sleeps when `step` returns false and returns a function that wakes it.
