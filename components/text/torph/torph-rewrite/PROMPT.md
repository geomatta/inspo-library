# Prompt: chat bubble rewritten in three tones

Build `Rewrite` (React, TypeScript, Tailwind, `'use client'`) using the real library `torph@0.2.0` (MIT) and its `mask` plugin. Do not re-create the morph.

1. `pnpm add torph@0.2.0`. Import `{ TextMorph } from 'torph/react'` and `{ mask } from 'torph/plugins/mask'`. Make `const MASK = [mask()]` at module level.
2. Root: flex column, align end, justify end, gap 8 px, height 108 px.
3. Bubble: max width 256 px, panel radius, padding 10 x 14 px, 13 px medium text, sunken surface (own variable `--torph-rewrite-bubble`). A small tail at the bottom right (10 px square, rotated 45 degrees). Message inside `<TextMorph>` (default engine).
4. Tone row: flex, gap 5 px, left padding 2 px, 12 px medium, muted. An 11 px sparkle SVG (4-point star, `currentColor`, aria-hidden, accent colour, own variable `--torph-rewrite-icon`), then `<TextMorph plugins={MASK}>{tone}</TextMorph>`.
5. Props: `messages` (`{ tone, body }[]`), `interval` (default 2400), `className`.
6. State: index advanced by `setInterval` modulo length. Reduced motion (media query, `useSyncExternalStore`, server value false): no interval, stay on index 0.
7. Demo (test data): Direct "Running late, be there soon."; Friendly "Running a bit behind, I'll be there soon."; Professional "I'm running a little behind, should be there soon." Neutral container (raised surface, border, panel radius).

Use only project tokens. No default Tailwind palette.

## Verification
- Bubble text and tone change together every 2.4 seconds and loop.
- The tone label rises from behind its line (mask); the label box does not move.
- Longest message fits in two lines without overflow at 375 px.
- Reduced motion: no cycle, first rewrite shown.

## Shared files

Also create these helper files, because the component imports them (do not inline copies):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
