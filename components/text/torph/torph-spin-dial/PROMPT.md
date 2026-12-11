# Prompt: Torph spin dial (React/Next.js)

Build a `SpinDial` React component: a round dial you turn or flick, with the value in the middle morphing via the real library `torph`, not your own morph.

1. Install `torph@0.2.0` (MIT, Lochie Axon) and `web-haptics@0.0.6`.
2. `'use client'`. Props: `max = 500`, `label`, `format = v => '$' + v`, `duration`, `ease` (string or spring object, forwarded to `TextMorph`), `introFlick = true`, `onChange`, `className`.
3. DOM: root flex column centred. A `div role="slider" tabIndex=0` 9rem circle (`aria-label`, `aria-valuemin 0`, `aria-valuemax`, `aria-valuenow`, `aria-valuetext`), muted background, inset 1px border, `touch-action: none`, `user-select: none`, grab cursor, visible `:focus-visible` outline. Inside: an aria-hidden `face` (absolute, inset 0, circle, `repeating-conic-gradient(from 0deg, tick 0deg 0.7deg, transparent 0.7deg 6deg)`, `mask: radial-gradient(circle closest-side, transparent 76%, #000 77%)`, plus `::after` marker dot 0.5rem at `top: 0.3125rem`, centred) and a `span` holding `<TextMorph ease duration>{format(value)}</TextMorph>`, 1.75rem, semibold, tabular numbers.
4. Physics, fixed 60 Hz step in a rAF loop that parks when settled. State `{angle, vel, grabbed, pointer}`. `STEP_DEG 7`, span `max * 7`. If `|vel| > 1.2`: `vel *= 0.955; angle += vel`; clamp to `0..span` and `vel *= -0.4` on a hit. Else home to `notch = round(angle / 7) * 7`: `vel = (vel + (notch - angle) * 0.22) * 0.6; angle += vel`; park when `|vel| < 0.01` and `|notch - angle| < 0.05`. Write `rotate(angle deg)` to the face. Value is `clamp(round(angle / 7), 0, max)`; call `setValue` and `onChange` only when it changes.
5. Pointer: on down, `setPointerCapture`, `grabbed = true`, store the pointer angle (`atan2` from the dial centre), `vel = 0`. On move, take the delta, wrap it into -180..180, add to `angle` (clamped), `vel = vel * 0.6 + delta * 0.4`. On up or cancel, release and wake the loop.
6. Haptics: `trigger('selection')` from `useWebHaptics` on a value change when grabbed or `|vel| < 1.2`.
7. Keys: arrows +-1, PageUp and PageDown +-25, `preventDefault`, set `angle = clamp(value + step) * 7`, `vel = 0`.
8. Intro: if `introFlick` and not reduced motion, set `vel = 26` once on mount. Reduced motion (`matchMedia`): snap the angle to a notch, no coasting.
9. Demo (test data only): label "Goal", `ease={{ stiffness: 150, damping: 19, mass: 1.2 }}`, raised surface card.

## Verification
- On load the dial spins down and lands on a notch; the number morphs and counts up.
- Drag round: the value follows 1 unit per 7 degrees; release with speed and it coasts, bounces at 0 and `max`, then snaps to a notch.
- Arrow and page keys work, focus ring visible. Touch drag does not scroll the page.
- Reduced motion: no intro flick or coasting. No console errors.

## Shared files

Also create these helper files, because the component imports them (do not inline copies):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
- `components/text/_shared/use-motion-loop.ts`: `useMotionLoop(setup)`, `FRAME` (1000 / 60) and the `Motion` type (`{ step(): boolean; paint(): void }`): a fixed-step requestAnimationFrame loop that sleeps when `step` returns false and returns a function that wakes it.
- `components/text/_shared/math.ts`: `clamp(value, min, max)`.
