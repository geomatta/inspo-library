# Prompt: Delta badge with a trend flash

Build `Delta` (React, TypeScript, Tailwind, `'use client'`) with the real library `torph@0.2.0` (MIT) and its plugin `torph/plugins/trend`. Do not re-create the morph.

1. `pnpm add torph@0.2.0`.
2. Root `div`: inline flex, items center, padding 6 px 14 px, pill radius, sunken surface, foreground text, 22 px, weight 600.
3. Inside it `<TextMorph plugins={plugins} ease={{ stiffness: 150, damping: 19, mass: 1.2 }}>{value}</TextMorph>` where `plugins = useMemo(() => [trend({ up: upColor, down: downColor })], [upColor, downColor])`.
4. Props: `value`, `upColor`, `downColor`, `ease` (default the spring above), `className`.
5. Demo (test data, in `demo.tsx` only): `+2.4%`, `−0.8%`, `+11.2%`, `0.0%`, `−13.6%` (U+2212 minus, not a hyphen), cycling every 1600 ms. Neutral raised container. Hold on the first figure under reduced motion (read `prefers-reduced-motion` in a small hook).

Use only project tokens. No default Tailwind palette.

## Verification
- Changed characters flash on a rise and on a fall, then fade back; unchanged ones stay still.
- Screen reader copy of the value exists. Reduced motion: no morph or flash.
- 375 px: no overflow.

## Shared files

Also create these helper files, because the component imports them (do not inline copies):

- `components/text/_shared/use-cycle.ts`: `useCycle(length, interval, paused = false)`: steps an index through 0..length-1 on an interval in ms; holds on item 0 under reduced motion, when paused, or with fewer than two items.
- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
