# Prompt: "Edited 2 mins ago" line with a morphing time

Build `RelativeTime` (React, TypeScript, Tailwind, `'use client'`) using the real library `torph@0.2.0` (MIT, by Lochie Axon). Do not re-create the morph.

1. `pnpm add torph@0.2.0`. Import `{ TextMorph } from 'torph/react'`. No plugin.
2. Line: a `span`, text 18 px, weight 600, line height 1.35, foreground colour. Expose `--relative-time-size`.
3. Content: `{label} <TextMorph>{items[index]}</TextMorph>`. The label is static, the time morphs.
4. Cycle: index starts at 0, advances every `interval` ms (default 1600) and wraps. Use `setInterval`, clear it on unmount.
5. Reduced motion: read `matchMedia('(prefers-reduced-motion: reduce)')` (subscribe to changes). When set, no timer, index stays 0.
6. Props: `label: string`, `items: readonly string[]`, `interval?: number`, `className?: string`.
7. Demo (test data, in `demo.tsx` only): label `Edited`, items `just now`, `1 min ago`, `2 mins ago`, `3 mins ago`, `10 mins ago`, `1 hour ago`, in a neutral raised-surface panel, centred.

Use only project tokens. No default Tailwind palette.

## Verification
- "Edited" never moves. The time morphs every 1.6 s and loops.
- "min" and "ago" stay in place across steps; the figure and the plural s move.
- The DOM holds the current text (screen reader copy) and an `aria-hidden` animated layer.
- Reduced motion: shows "Edited just now" and never changes.
- 375 px: no overflow.

## Shared files

Also create these helper files, because the component imports them (do not inline copies):

- `components/text/_shared/use-cycle.ts`: `useCycle(length, interval, paused = false)`: steps an index through 0..length-1 on an interval in ms; holds on item 0 under reduced motion, when paused, or with fewer than two items.
- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
