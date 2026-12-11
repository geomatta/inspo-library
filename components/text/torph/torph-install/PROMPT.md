# Prompt: Torph install command (React/Next.js)

Build an `Install` React component that shows a shell prompt and a line that cycles through install commands, morphing between them with the real library, not your own morph.

1. Install `torph@0.2.0` (MIT, by Lochie Axon). No other package.
2. Create `Install` (`'use client'`). Props: `commands: string[]`, `interval = 1600`, `prompt = '$ '`, `autoplay = true`, `duration`, `ease` (forwarded to `TextMorph`), `className`.
3. Layout: `div` inline-flex, `align-items: baseline`, monospace font, weight 400, size `var(--torph-install-size, 1.125rem)`, line-height 1.35, foreground colour. Inside: `<span aria-hidden>` with the prompt (muted colour, `user-select: none`, `white-space: pre`) and `<TextMorph>{line}</TextMorph>` from `torph/react`.
4. State: `index`. An interval advances `(i + 1) % commands.length` every `interval` ms. Clear it on unmount. Skip it when `autoplay` is false, there are fewer than two commands, or the user prefers reduced motion (read `matchMedia('(prefers-reduced-motion: reduce)')`, listen for changes). Then the first command stays.
5. Demo (test data only): `['npm i torph', 'pnpm add torph', 'yarn add torph', 'bun add torph']`, in a centred raised surface card.

## Verification
- The line changes every 1.6 s and characters shared between commands (`pm`, ` add `) stay while others move.
- DOM has the current command as real text, the prompt is aria-hidden.
- Reduced motion on: the line holds on `npm i torph`.
- Unmount: no timer left. No console errors.

## Shared files

Also create these helper files, because the component imports them (do not inline copies):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
