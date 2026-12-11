# Prompt: Greetings pill that morphs between scripts

Build `Greetings` (React, TypeScript, Tailwind, `'use client'`) using the real library `torph@0.2.0` (MIT, by Lochie Axon). Do not re-create the morph.

1. `pnpm add torph@0.2.0`. Import `{ TextMorph } from 'torph/react'`. No plugin.
2. Pill: `div`, inline flex, centred items, gap 8 px, pill radius, sunken surface background, padding 10 px 18 px, text 16 px, weight 500, line height 1.25, foreground colour. Expose `--greetings-size`, `--greetings-pad-x`, `--greetings-pad-y`.
3. Inside the pill: `<TextMorph>{items[index]}</TextMorph>`.
4. Cycle: index starts at 0, advances every `interval` ms (default 1800) and wraps. Use `setInterval`, clear it on unmount.
5. Reduced motion: read `matchMedia('(prefers-reduced-motion: reduce)')` (subscribe to changes). When set, no timer, index stays 0.
6. Props: `items: readonly string[]`, `interval?: number`, `className?: string`. No content inside the component.
7. Demo (test data, in `demo.tsx` only): `Hello`, `Bonjour`, `مرحبا`, `Привет`, `שלום`, `こんにちは`, `नमस्ते` in a neutral raised-surface panel, centred.

Use only project tokens. No default Tailwind palette.

## Verification
- The pill morphs to each word every 1.8 s and loops after the seventh.
- Arabic and Hebrew words morph from the right edge.
- The DOM holds the current word as real text (screen reader copy) and an `aria-hidden` animated layer.
- Reduced motion: shows "Hello" and never changes.
- 375 px: no overflow.

## Shared files

Also create these helper files, because the component imports them (do not inline copies):

- `components/text/_shared/use-cycle.ts`: `useCycle(length, interval, paused = false)`: steps an index through 0..length-1 on an interval in ms; holds on item 0 under reduced motion, when paused, or with fewer than two items.
- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
