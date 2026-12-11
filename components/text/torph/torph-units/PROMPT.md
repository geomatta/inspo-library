# Prompt: Torph units

Build `Units` (React, TypeScript, Tailwind, `'use client'`) using the real library `torph@0.2.0` (MIT, `TextMorph` from `torph/react`). Do not re-create the morph.

1. `pnpm add torph@0.2.0`.
2. Card: flex column, centered, gap 12 px, padding 20 px, border, raised surface, panel radius.
3. Inside, a 3-column grid (`1fr auto 1fr`, gap 16 px, centered): `<TextMorph>{glued[i]}</TextMorph>`, an aria-hidden en dash, `<TextMorph>{spaced[i]}</TextMorph>`. Value text: 24 px, semibold, line height 1.35, foreground colour. Expose `--torph-units-size`.
4. `useCycle`: index steps every 1600 ms (prop `interval`), stops when paused or when `prefers-reduced-motion: reduce` (holds index 0).
5. Pause button below, min 44 x 44 px, `aria-pressed`, labels from props, visible focus.
6. Props: glued, spaced, separator, interval, pauseLabel, playLabel, className.
7. Demo (test data): glued `819K, 990K, 9.9M, 19.4M`; spaced `910 KB, 1.2 MB, 12 MB, 1.25 GB`.

Use only project tokens. No default Tailwind palette.

## Verification
- Both values change together every 1.6 s and the digits morph (no hard swap).
- Pause stops the cycle, Play resumes. Focus ring visible.
- Reduced motion: stays on 819K and 910 KB.
- 375 px: no overflow.

## Shared files

Also create these helper files, because the component imports them (do not inline copies):

- `components/text/_shared/use-cycle.ts`: `useCycle(length, interval, paused = false)`: steps an index through 0..length-1 on an interval in ms; holds on item 0 under reduced motion, when paused, or with fewer than two items.
- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
