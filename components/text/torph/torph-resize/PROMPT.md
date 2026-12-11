# Prompt: Torph resize

Build `Resize` (React, TypeScript, Tailwind, `'use client'`) using the real library `torph@0.2.0` (`TextMorph` from `torph/react`, MIT). Do not re-create the morph. `pnpm add torph@0.2.0`.

1. Row: flex, stretch. Cell plus handle.
2. Cell: `box-sizing: content-box`, width = state `width` (px, content width), padding 12 px 14 px, overflow hidden, border on top, bottom and left, left radius, sunken surface. `transition: width 400ms cubic-bezier(0.19, 1, 0.22, 1)`; 0 ms while dragging or under reduced motion.
3. Text: 13 px, weight 500, line-height 1.55, left aligned, foreground. Render `<TextMorph>{wrap(text, maxChars)}</TextMorph>`.
4. `wrap(text, maxChars)`: split on spaces, greedy fill, join lines with `\n` (Torph's root is nowrap). `maxChars = max(8, floor(width / charWidth))`. `charWidth` is measured in a layout effect from an invisible, absolute, `white-space: pre`, aria-hidden copy of the full text in the same classes: its width divided by the text length. Start value 6.6.
5. Handle: `span role="slider"`, 12 px wide, border-colour background, right radius, 2 x 16 px muted grip, `touch-action: none`, `ew-resize`, 44 px hit area, visible focus ring. Pointer capture on down, `from = clientX - width`, width = clamp(clientX - from, 68, 208) rounded.
6. Keyboard: Arrow Left and Right change width by 16 (clamped). `aria-valuemin` 68, `aria-valuemax` 208, `aria-valuenow` width.
7. Idle loop: every 1900 ms set width to the next of `[208, 140, 68, 140]`. Off after the first touch and under reduced motion.
8. Props: text, min, max, stops, interval, keyStep, label, className.
9. Demo (test data): "Drag the handle to rewrap this sentence.", label "Frame width", inside a neutral raised panel.

Use only project tokens. No default Tailwind palette.

## Verification
- At 208 px the sentence is on two lines; at 140 px on three; at 68 px on many short lines, never wider than the cell.
- Words travel to their new lines (morph), not a fade. Idle loop runs, stops on touch.
- Drag follows the pointer with no lag. Arrow keys work. Focus ring visible.
- Reduced motion: no loop, no transition, text swaps. 375 px: no overflow.

## Shared files

Also create these helper files, because the component imports them (do not inline copies):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
- `components/text/_shared/math.ts`: `clamp(value, min, max)`.
