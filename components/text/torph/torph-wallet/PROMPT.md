# Prompt: Wallet pill with a morphing label

Build `Wallet` (React, TypeScript, Tailwind, `'use client'`) with the real libraries `torph@0.2.0` (MIT) and `motion@12.23.12`. Do not re-create the morph.

1. `pnpm add torph@0.2.0 motion@12.23.12`.
2. Root `div`: inline flex, items center, gap 8 px, padding 10 px 18 px, pill radius, sunken surface, foreground text, 16 px, weight 500.
3. Inside it a flex row with `AnimatePresence`, then `<TextMorph>{label}</TextMorph>` (default settings, no plugin).
4. When `avatarSrc` is set, render `motion.div` with `initial={{ opacity: 0, scale: 0.5, width: 0 }}`, `animate={{ opacity: 1, scale: 1, width: 'auto' }}`, `exit={{ opacity: 0, scale: 0.5, width: 0 }}`, `transition={{ duration: 0.2 }}`. Inside, a round `motion.img`, 20 x 20 px, `alt=""`, `margin-right: 0.5rem`.
5. Props: `label`, `avatarSrc`, `avatarSize` (20), `avatarDuration` (0.2), `className`. Reduced motion: duration 0 (read `prefers-reduced-motion`); Torph handles its own.
6. Demo (test data, in `demo.tsx` only): labels `Connect wallet`, `Connecting…`, `0xd55a…d2685`, `lochie.eth`, cycling every 1800 ms. Avatar from index 2 on. Neutral raised container. Hold on the first label under reduced motion.

Use only project tokens. No default Tailwind palette.

## Verification
- The pill resizes smoothly as the label morphs. The avatar grows in at the address state and out when the cycle restarts.
- Screen reader copy of the label exists. Reduced motion: no morph, no avatar animation.
- 375 px: no overflow.

## Shared files

Also create these helper files, because the component imports them (do not inline copies):

- `components/text/_shared/use-cycle.ts`: `useCycle(length, interval, paused = false)`: steps an index through 0..length-1 on an interval in ms; holds on item 0 under reduced motion, when paused, or with fewer than two items.
- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
