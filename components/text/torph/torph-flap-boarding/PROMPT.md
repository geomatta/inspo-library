# Prompt: boarding pass with flipping departure-board values

Build `BoardingPass` (React, TypeScript, Tailwind tokens, `'use client'`) with the real library `torph@0.2.0` (MIT). Do not re-create the flip.

1. `pnpm add torph@0.2.0`. Import `TextMorph` from `torph/react` and `flap` from `torph/plugins/flap`.
2. Size container (`container-type: inline-size`, max width 34 rem). Design unit `u = 100cqw / 900`.
3. Wrapper `filter: drop-shadow(0 0 1px <border colour>)`. Ticket: flex row, radius 36u, raised surface, a `mask` of two radial gradients (`circle at calc(100% - 240u + 1.5u) 0` and the same at `100%`, transparent 28u then black, `mask-composite: intersect`) that cuts notches on the stub's perforation.
4. Main column (flex 1): padding 52u 56u, gap 36u. Heading: 26u, caps, letter-spacing 0.08em, weight 500, muted. Route: row, gap 36u, 112u, weight 700, tracking -0.03em, line-height 1: origin as `TextMorph`, a 64u plane SVG (viewBox 0 0 24 24, path `M21.5 10.75C22.33 10.75 23 11.31 23 12s-.67 1.25-1.5 1.25H14.5L9.75 21h-2l2.5-7.75h-5l-2 2.75H1.75l1-3.25v-1.5l-1-3.25h1.5l2 2.75h5L7.75 3h2l4.75 7.75z`, accent fill), destination text. Fields row: gap 80u with Gate and Boards.
5. Field: column, gap 8u, mono 60u weight 600, a 22u caps label (tracking 0.12em, muted) above the value. The value is `<TextMorph plugins={[flap()]} duration={1000}>`.
6. Stub: 240u wide, centred, dashed left border 3u, holds the Seat field at 80u.
7. Timeline: legs `{at, gate, time, seat}`, loop 4875 ms, 100 ms tick. Leg = last with `at <= elapsed`. Reduced motion: first leg.
8. Props: heading, origin, destination, legs, loopDuration, labels, planeLabel, flapDuration, className. Own variables `--torph-flap-boarding-card|accent`.
9. Demo (test data): "TA 218 · Fri 12 Dec", origin from the viewer's time zone (fallback SYD), destination MEL, legs 0: B12/09:40/14A, 1000: C04, 2000: 10:25, 3000: seat 03C (held until the loop ends).

## Verification
- Notches sit on the perforation at top and bottom, hairline follows the shape.
- Gate, time and seat flip at their cue times; origin flips once after load.
- 320 px: no overflow, text readable. Reduced motion: no flipping.

## Shared files

Also create these helper files, because the component imports them (do not inline copies):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
