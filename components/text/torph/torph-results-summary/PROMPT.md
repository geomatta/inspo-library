# Prompt: results summary sentence that morphs

Build `ResultsSummary` (React, TypeScript, Tailwind, `'use client'`) using the real library `torph@0.2.0` (MIT). Do not re-create the morph.

1. `pnpm add torph@0.2.0`. Import `{ TextMorph } from 'torph/react'`.
2. Root `div`: 18 px (own variable `--torph-results-summary-size`), weight 600, line height 1.35, foreground colour.
3. Inside it `<TextMorph ease={{ stiffness: 150, damping: 19, mass: 1.2 }}>{sentence}</TextMorph>`. Keep the ease object as a module constant.
4. Props: `items` (`{ shown, total }[]`), `format(item) => string`, `interval` (default 2000), `className`.
5. State: index, advanced by `setInterval` modulo length. Reduced motion (media query read in a small hook, `useSyncExternalStore`, server value false): no interval, stay on index 0.
6. Demo (test data): states 24/1208, 24/986, 12/986, 12/47; sentence `Showing {shown} of {total} results` with total formatted by `toLocaleString('en')`. Put it in a neutral container (raised surface, border, panel radius).

Use only project tokens. No default Tailwind palette.

## Verification
- Sentence reads "Showing 24 of 1,208 results" first, then only the changed figures move, every 2 seconds, and it loops.
- Motion is a soft spring with a slight overshoot, no hard cut.
- Reduced motion: no cycle, first sentence shown.
- 375 px: no overflow.

## Shared files

Also create these helper files, because the component imports them (do not inline copies):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
