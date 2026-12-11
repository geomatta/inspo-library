# Prompt: sign-in code card with slot-morphing digits

Build `SlotAuth` (React, TypeScript, Tailwind tokens, `'use client'`) with the real library `torph@0.2.0` (MIT). Do not re-create the morph.

1. `pnpm add torph@0.2.0`. Import `TextMorph` from `torph/react` and `slot` from `torph/plugins/slot`.
2. Wrap in a size container (`container-type: inline-size`, max width 30 rem). Define design unit `u = 100cqw / 880`.
3. Card: column, gap 40u, padding 56u 56u 52u, radius 48u, raised surface, 3u inset border. Head row: title (42u, 500, muted) left, a 56u SVG ring right (viewBox 0 0 36 36, r 15, stroke 5, rotated -90deg: track in the sunken colour, second circle in the accent colour with `stroke-dasharray 94.25`, `stroke-dashoffset = 94.25 * elapsedShare`, 160 ms linear transition). Ring has `role="img"` and an aria-label.
4. Cells row: gap 16u, six cells, each flex 1, height 170u, radius 28u, sunken background, 3u inset border, mono font 104u weight 600, content centred. The cell at index 3 gets margin-left 28u.
5. Each cell is `<TextMorph plugins={[slot()]} duration={900}>{digit}</TextMorph>`. Cell i receives its new digit `i * 70` ms after the code changes (state plus timeout).
6. Cycle codes every 3500 ms (round = floor(elapsed / 3500)). Update every 160 ms. Under reduced motion hold the first code.
7. Props: title, codes, timeoutLabel, codeDuration, stagger, morphDuration, groupAfter, autoPlay, className. Own variables `--torph-slot-auth-card|cell|accent`.
8. Demo (test data): "Your sign-in code", codes 482913, 075264, 731058.

Only project tokens, no default Tailwind palette.

## Verification
- Six digits in two groups of three; at each change the cells turn left to right 70 ms apart.
- Ring drains once per code and refills.
- Resize the frame: all parts scale together, no overflow at 320 px.
- Reduced motion: first code held. Text is selectable DOM text.

## Shared files

Also create these helper files, because the component imports them (do not inline copies):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
