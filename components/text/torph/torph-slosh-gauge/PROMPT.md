# Prompt: slosh gauge with a morphing percentage

Build `SloshGauge` (React, TypeScript, Tailwind tokens, `'use client'`) with `torph@0.2.0` (MIT) for the number. Do not re-create the morph.

1. `pnpm add torph@0.2.0`. The percentage is `<TextMorph>{`${round(level * 100)}%`}</TextMorph>`.
2. Root: relative flex, width 100%, max 22 rem. Two absolute full-size layers with the value centred, 32 px, weight 700, tabular, `pointer-events: none`: the first in the foreground colour, the second (`aria-hidden`) in the accent-foreground colour with `clip-path` set every frame to the liquid surface polygon plus the bottom corners.
3. Tank: `role="slider"`, vertical, aria-valuemin 0, max 100, now, valuetext, tabindex 0, height 8 rem, panel radius, sunken fill, 1 px inset border, overflow hidden, `touch-action: none`. Inside an SVG (viewBox 0 0 100 60, `preserveAspectRatio="none"`, aria-hidden) with one accent-filled `path`.
4. Physics in a ref, fixed 1000/60 ms steps (accumulator capped at 120 ms), loop parks when settled. Constants: stiffness 0.09, damping 0.82, wave stiffness 0.16, wave damping 0.9, wave drive 0.55, wave speed 0.24, 24 points. Per step: `vel = (vel + (target - level) * 0.09) * 0.82; level += vel; waveVel = (waveVel - wave * 0.16) * 0.9 - vel * 0.55; wave += waveVel; phase += 0.24`. Paint: `base = 60 - level * 60`, `amp = clamp(wave * 22, -7, 7)`, `y = base + amp * sin(phase + t * PI * 2.2) + amp * 0.5 * (t - 0.5)`, path `M..L..` then `L100 60 L0 60 Z`.
5. Input: pointer down captures and scrubs (`level = clamp(1 - (clientY - top) / height, 0, 1)`), move with a button held scrubs. Keys: arrows +-0.05, Page keys +-0.1, Home 0, End 1.
6. Auto fill: every 2600 ms go to the next level until the user acts.
7. Reduced motion: jump to the target, no auto fill.
8. Props: label, levels, fillEvery, keyStep, onChange, className. Own variables `--torph-slosh-gauge-*`.
9. Demo (test data): levels 0.72, 0.52, 0.95, 0.46; label "Fill".

## Verification
- Level springs past and back; the surface rings then settles; the loop stops at rest.
- Digits above the liquid line are dark, those below are light, switching along the wave.
- Drag, tap and keyboard all set the level; focus ring visible; reduced motion jumps.

## Shared files

Also create these helper files, because the component imports them (do not inline copies):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
- `components/text/_shared/use-motion-loop.ts`: `useMotionLoop(setup)`, `FRAME` (1000 / 60) and the `Motion` type (`{ step(): boolean; paint(): void }`): a fixed-step requestAnimationFrame loop that sleeps when `step` returns false and returns a function that wakes it.
- `components/text/_shared/math.ts`: `clamp(value, min, max)`.
