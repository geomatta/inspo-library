# Prompt: Torph action

Build `Action` (React, TypeScript, Tailwind, `'use client'`) using the real library `torph@0.2.0` (MIT, `TextMorph` from `torph/react`). Do not re-create the morph.

1. `pnpm add torph@0.2.0`.
2. Pill: flex row, centered, gap 10 px, padding 12 px 24 px 12 px 18 px, pill radius, border, raised surface, `overflow: hidden`, 16 px medium text, foreground colour.
3. Icon box 24 x 24, aria-hidden, two icons stacked absolutely. Spinner (23 px, ring at 10 percent opacity plus a rotating arc, `rotate` 0.5 s linear infinite) and check (21 px filled circle with a check stroke in the surface colour). Hidden: opacity 0, scale 0.6. Shown: opacity 1, scale 1, delay 0.1 s. Transition `opacity` and `scale` 0.78 s with this `linear()` spring (mass 4, stiffness 800, damping 80): `0, 0.085, 0.268, 0.476, 0.664, 0.814, 0.921, 0.988, 1.025, 1.041, 1.043, 1.037, 1.029, 1.02, 1.012, 1.006, 1.002, 1, 0.999, 0.998, 0.998, 0.999, 0.999, 0.999, 1`.
4. Label: `<TextMorph duration={600} ease="cubic-bezier(0.41, 1.03, 0.6, 1.03)">`. Wrap it in a box with 2 rem horizontal padding, equal negative margin and a left-right `mask-image` gradient (transparent, black at 2 rem, black until 100% minus 2 rem, transparent).
5. Index steps every 2000 ms (prop `interval`), stops when paused or when `prefers-reduced-motion: reduce` (holds index 0, spinner and icon transition off).
6. Pause button below, min 44 x 44 px, `aria-pressed`, visible focus.
7. Props: labels (two strings), interval, pauseLabel, playLabel, className. Expose `--torph-action-mask-size`.
8. Demo (test data): "Processing Transaction", "Transaction Safe".

Use only project tokens. No default Tailwind palette. Put icon CSS in a `.css` file with `data-part` selectors.

## Verification
- Every 2 s the label morphs and the icon swaps with a slight overshoot; the spinner spins while processing.
- Label edges fade during the morph.
- Pause stops, Play resumes. Focus ring visible.
- Reduced motion: stays on Processing, no spin.
- 375 px: no overflow.

## Shared files

Also create these helper files, because the component imports them (do not inline copies):

- `components/text/_shared/use-cycle.ts`: `useCycle(length, interval, paused = false)`: steps an index through 0..length-1 on an interval in ms; holds on item 0 under reduced motion, when paused, or with fewer than two items.
- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
