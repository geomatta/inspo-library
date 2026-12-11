# Torph: slosh gauge, AI spec

## What this is
A wrapper over `torph@0.2.0` (`TextMorph` from `torph/react`, no plugin) for the percentage. The liquid physics is own code, copied from the source `SloshGauge` on https://torph.lochie.me/examples. Do not rebuild the digit morph.

## Anatomy
- `div[data-torph=slosh-gauge]` root: relative, flex, max 22 rem.
- Two `[data-part=value]` layers, absolute, centred, 32 px, weight 700, tabular, `pointer-events: none`. The second has `data-over`, `aria-hidden`, and a per-frame `clip-path: polygon(...)` that follows the liquid surface and is coloured for the liquid.
- `[data-part=tank]`: `role="slider"` (vertical, 0 to 100, `aria-valuetext`), tabindex 0, height 8 rem, radius panel, sunken fill, inset border, `touch-action: none`, `cursor: ns-resize`.
- `[data-part=liquid]`: SVG viewBox 100 x 60, `preserveAspectRatio="none"`, one `path` rewritten each frame.
- Physics (state in a ref, fixed 60 Hz steps, accumulator capped at 120 ms): `vel = (vel + (target - level) * 0.09) * 0.82`; `waveVel = (waveVel - wave * 0.16) * 0.9 - vel * 0.55`; `phase += 0.24`; surface y = `base + amp * sin(phase + t * 2.2 * PI) + amp * 0.5 * (t - 0.5)`, `amp = clamp(wave * 22, -7, 7)`. The loop parks when `|vel| <= 0.0004`, `|target - level| <= 0.001`, `|wave| <= 0.02`, `|waveVel| <= 0.01`.
- Input: pointer down captures and sets level from the pointer y inside the tank; move with a button held keeps scrubbing. Keys: arrows 0.05, Page keys 0.1, Home 0, End 1.
- Auto fill: every `fillEvery` ms steps through `levels` until the user acts.

## Test data vs component
Component: layout, physics, input, typed props. Test data in `demo.tsx` only: the four levels (0.72, 0.52, 0.95, 0.46) and the label.

## States
Auto filling, user control, settling (wave rings), reduced motion (jump, no auto fill).

## Accessibility
Slider pattern (ARIA Authoring Practices): role, name, value, valuetext, vertical orientation, full keyboard, visible focus ring (2 px accent, offset 2 px). Torph keeps a text copy of the value; the second visual copy is aria-hidden so it is read once. Reduced motion: `usePrefersReducedMotion` makes the physics jump to the target and stops auto fill. Touch: the tank is 128 px tall and full width.

## SEO and GEO
The percentage is real text in the DOM. Not a content component.

## Animation
Spring and wave run in one rAF loop writing the `path` `d` attribute and a `clip-path` (not transform or opacity: needed for the liquid shape; one small path, 25 points). The loop parks at rest. Digit morph: the library, default settings.

## Tokens
Project: `color-surface`, `color-surface-sunken`, `color-border`, `color-foreground`, `color-accent`, `color-accent-foreground`, `font-sans`, `radius-panel`.
Own variables: `--torph-slosh-gauge-tank` (default `var(--color-surface-sunken)`), `--torph-slosh-gauge-liquid` (default `var(--color-accent)`), `--torph-slosh-gauge-ink` (default `var(--color-foreground)`), `--torph-slosh-gauge-ink-over` (default `var(--color-accent-foreground)`), `--torph-slosh-gauge-height` (8 rem), `--torph-slosh-gauge-value-size` (2 rem).

## Optimization
No work at rest. Fixed-step integration. Passive-safe pointer handlers. Only `torph` as extra dependency.

## Variations (document only)
- Horizontal tank: swap the axis in `scrub` and the keys.
- Controlled level: lift `level` to a prop.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
- `components/text/_shared/use-motion-loop.ts`: `useMotionLoop(setup)`, `FRAME` (1000 / 60) and the `Motion` type (`{ step(): boolean; paint(): void }`): a fixed-step requestAnimationFrame loop that sleeps when `step` returns false and returns a function that wakes it.
- `components/text/_shared/math.ts`: `clamp(value, min, max)`.
