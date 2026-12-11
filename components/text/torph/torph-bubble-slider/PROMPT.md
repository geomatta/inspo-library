# Prompt: Torph bubble slider (React/Next.js)

Build a `BubbleSlider` React component: a range slider whose value sits in a bubble above the thumb. The bubble swings on a spring as the thumb moves and the digits morph with the real library `torph`, not your own morph.

1. Install `torph@0.2.0` (MIT, Lochie Axon) and `web-haptics@0.0.6`.
2. `'use client'`. Props: `values: number[]` (presets, first is start), `max = 100`, `autoplayMs = 1700`, `format = v => v + '%'`, `label`, `onChange`, `className`.
3. DOM: track (6 px tall, pill, muted bg), `fill` (accent, `transform-origin: left`, `scaleX`), a native `input type="range"` (min 0, `max`, `aria-label`, `aria-valuetext`, opacity 0, absolute, full width, 44 px tall, its thumb 18 px), an `anchor` (zero size, `translateX(thumbX)`) holding the `thumb` (18 px circle) and the `bubble` (padding 6px 12px, radius 14 px, `corner-shape: superellipse(1.25)`, `bottom: 1.25rem`, `transform-origin: 50% calc(100% + 9px)`). Bubble tail: `::after`, 16 px square, `z-index -1`, `transform: translate(-50%, calc(-50% - 2.3px)) scaleX(0.72) rotate(45deg)`, radius `0 0 4px 0`. Inside the bubble `<TextMorph>{format(value)}</TextMorph>`, 22 px, tabular numbers, high-contrast text. Root `max-width 21.5rem`, padding `2rem 2.75rem 0.5rem`.
4. thumbX = `9 + value / max * (width - 18)`.
5. Physics, fixed 60 Hz step in a rAF loop that parks when settled. Bob `{x, lag, vel}`: `vel = (vel + (x - lag) * 0.16) * 0.67; lag += vel`. Tilt `28 * tanh((lag - x) / 30)` deg, stretch `min(|vel| * 0.006, 0.13)`. Bubble transform `translateX(-50%) rotate(tilt) scale(1 - stretch * 0.7, 1 + stretch)`. Settled when `|vel| < 0.02` and `|x - lag| < 0.05`. Write transforms straight to the DOM; call `setValue` only when the rounded value changes.
6. Preset glide: `play += (to - play) * 0.09` per step. Autoplay moves `to` to the next preset every `autoplayMs`. First user `onChange` stops it, sets `play = to = value`, calls `trigger('selection')` from `useWebHaptics`.
7. ResizeObserver on the track: recompute x, set `lag = x`, `vel = 0`.
8. Reduced motion (`matchMedia`): no autoplay, no swing.
9. Demo (test data only): presets `[72, 18, 94, 41, 63]`, label "Brightness", inside a raised surface card.

## Verification
- Autoplay: thumb glides, bubble swings and the digits morph, every 1.7 s.
- Drag or arrow keys: value follows, bubble leans against the motion, autoplay stops.
- Visible focus ring on the thumb with keyboard. Tap row 44 px.
- Resize the container: no swing, no jump. Reduced motion: still.
- 375 px: ends of the track keep the bubble inside the card. No console errors.

## Shared files

Also create these helper files, because the component imports them (do not inline copies):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
- `components/text/_shared/use-motion-loop.ts`: `useMotionLoop(setup)`, `FRAME` (1000 / 60) and the `Motion` type (`{ step(): boolean; paint(): void }`): a fixed-step requestAnimationFrame loop that sleeps when `step` returns false and returns a function that wakes it.
