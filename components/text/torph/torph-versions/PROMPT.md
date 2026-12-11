# Prompt: version number that morphs with a mask

Build `Versions` (React, TypeScript, Tailwind, `'use client'`) using the real library `torph@0.2.0` (MIT, by Lochie Axon) and its `mask` plugin. Do not re-create the morph.

1. `pnpm add torph@0.2.0`. Import `{ TextMorph } from 'torph/react'` and `{ mask } from 'torph/plugins/mask'`.
2. Define `const MASK = [mask()]` once at module level and pass `plugins={MASK}`.
3. Text: the `TextMorph` itself carries the classes: monospace font, 24 px, weight 400, line height 1.35, foreground colour. Expose `--versions-size`.
4. Cycle: index starts at 0, advances every `interval` ms (default 1400) and wraps. Use `setInterval`, clear it on unmount.
5. Reduced motion: read `matchMedia('(prefers-reduced-motion: reduce)')` (subscribe to changes). When set, no timer, index stays 0.
6. Props: `items: readonly string[]`, `interval?: number`, `className?: string`.
7. Demo (test data, in `demo.tsx` only): `v1.2.3`, `v1.3.0`, `v2.0.0`, `v2.0.1` in a neutral raised-surface panel, centred.

Use only project tokens. No default Tailwind palette.

## Verification
- The version changes every 1.4 s and loops. Only the changed characters move, sliding in from behind a mask.
- The DOM holds the current text (screen reader copy) and an `aria-hidden` animated layer.
- Reduced motion: shows "v1.2.3" and never changes.
- 375 px: no overflow.

## Shared files

Also create these helper files, because the component imports them (do not inline copies):

- `components/text/_shared/use-cycle.ts`: `useCycle(length, interval, paused = false)`: steps an index through 0..length-1 on an interval in ms; holds on item 0 under reduced motion, when paused, or with fewer than two items.
- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
