# Prompt: Filter pill with a morphing count

Build `Filters` (React, TypeScript, Tailwind, `'use client'`) with the real library `torph@0.2.0` (MIT). Do not re-create the morph.

1. `pnpm add torph@0.2.0`.
2. Root `div`: inline flex, items center, gap 8 px, padding 10 px 18 px, pill radius, sunken surface, foreground text, 16 px, weight 500.
3. Inside it `<TextMorph>{label}</TextMorph>` from `torph/react` (default settings, no plugin).
4. Props: `label`, `className`.
5. Demo (test data, in `demo.tsx` only): labels `All Markets`, `Markets (1)`, `Markets (2)`, `Markets (3)`, cycling every 1500 ms. Neutral raised container. Hold on the first label under reduced motion (read `prefers-reduced-motion` in a small hook).

Use only project tokens. No default Tailwind palette.

## Verification
- The pill resizes smoothly as the label morphs; "Markets (" stays still while the digit changes.
- Screen reader copy of the label exists. Reduced motion: no morph.
- 375 px: no overflow.
