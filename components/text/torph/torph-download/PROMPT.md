# Prompt: Download pill with an odometer label

Build `Download` (React, TypeScript, Tailwind project tokens, `'use client'`) using the real library `torph@0.2.0` (MIT). Do not re-create the morph.

1. `pnpm add torph@0.2.0`. Import `TextMorph` from `torph/react` and `odometer` from `torph/plugins/odometer`. Create `const ROLL = [odometer()]` at module level.
2. Layout: flex column, centred, gap 18 px, width 100%, max width 240 px.
3. Chip: inline-flex pill, padding 10 px 18 px (min height 44 px), 16 px medium, tabular numbers, sunken surface, pill radius. Inside: `<TextMorph duration={300} ease="cubic-bezier(0.41, 1.03, 0.6, 1.03)" plugins={ROLL}>{label}</TextMorph>`.
4. Track: 4 px high, full width, pill radius, hidden overflow. Fill: foreground colour, `width` transition linear, duration equals the tick (100 ms) while downloading and 0 otherwise. Track is `role="progressbar"` with aria-label and value.
5. Timeline (state `phase` and `progress`): idle shows "Download"; after 900 ms go to downloading; every 100 ms set progress = easeInQuad(elapsed / 2000) * 100 and show `${Math.round(progress)}%`; at 100% go to done and show "Downloaded"; after 1600 ms reset to idle with progress 0, then loop. Fill is 0 idle, progress downloading, 100 done.
6. Reduced motion (`matchMedia('(prefers-reduced-motion: reduce)')`): no timeline, idle label stays, fill transition off.
7. Props: idleLabel, doneLabel, progressLabel, runDuration, tick, idleDelay, doneDelay, morphDuration, morphEase, className. Expose `--torph-download-*` variables defaulting to project tokens.
8. Demo (test data): "Download", "Downloaded", "Download progress", inside a raised panel.

Use only project tokens. No default Tailwind palette.

## Verification
- Label cycles Download, 0 to 100 with rolling digits, Downloaded, Download. Fill grows with it and empties at once.
- The track exposes a progressbar value. Reduced motion shows only "Download".
- 375 px: no overflow.

## Shared files

Also create these helper files, because the component imports them (do not inline copies):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
