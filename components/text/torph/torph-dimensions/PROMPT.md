# Prompt: Torph dimensions

Build `Dimensions` (React, TypeScript, Tailwind, `'use client'`) using the real library `torph@0.2.0` (MIT, `TextMorph` from `torph/react`). Do not re-create the morph.

1. `pnpm add torph@0.2.0`.
2. Card: flex column, centered, gap 12 px, padding 20 px, border, raised surface, panel radius.
3. A `div` with 24 px, semibold, line height 1.35, `tabular-nums`, foreground colour, containing `<TextMorph ease={{ stiffness: 150, damping: 19, mass: 1.2 }}>{values[i]}</TextMorph>` (module-level constant for the spring). Expose `--torph-dimensions-size`.
4. `useCycle`: index steps every 1600 ms (prop `interval`), stops when paused or when `prefers-reduced-motion: reduce` (holds index 0).
5. Pause button below, min 44 x 44 px, `aria-pressed`, labels from props, visible focus.
6. Props: values, interval, pauseLabel, playLabel, className.
7. Demo (test data): `320 × 240`, `640 × 480`, `1280 × 720`, `1920 × 1080` (U+00D7).

Use only project tokens. No default Tailwind palette.

## Verification
- Digits morph with a springy settle every 1.6 s; figures keep equal width.
- Pause stops, Play resumes. Focus ring visible.
- Reduced motion: stays on 320 × 240.
- 375 px: no overflow.

## Shared files

Also create these helper files, because the component imports them (do not inline copies):

- `components/text/_shared/use-cycle.ts`: `useCycle(length, interval, paused = false)`: steps an index through 0..length-1 on an interval in ms; holds on item 0 under reduced motion, when paused, or with fewer than two items.
- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
