# Prompt: number that types itself with a caret

Build `NumberTyping` (React, TypeScript, Tailwind tokens, `'use client'`) with `torph@0.2.0` (MIT). Do not re-create the morph.

1. `pnpm add torph@0.2.0`. Render `<TextMorph cursorIndex={step.cursor}>{step.value}</TextMorph>`.
2. Frame: flex, centred both ways, min height 8 rem, padding `0 0.625rem 1rem`, 2.5 rem, weight 600, centred text, foreground colour. A `relative` line wrapper inside.
3. Caret: absolute, `top: 50%`, translateY(-50%), 1 px wide, 0.95em high, foreground at 55 percent, `left` in px, `transition: left 0.3s ease`, 1 s `step-start` blink (0 to 1 to 0).
4. Caret x: hidden absolute span (`visibility: hidden`, `white-space: pre`, `font: inherit`) with `value.slice(0, cursor)`; in `useLayoutEffect` set caret x = span right - line left.
5. Script: steps `{ value, cursor, delay }`; after `delay` ms of the current step go to the next, looping. Reduced motion: hold step 0, no blink, no slide.
6. Props: steps, label, className. Own variables `--torph-number-size|height|caret`.
7. Demo (test data): `$`(1,0) `$2`(2,150) `$20`(3,1200) `$20`(3,1800) `$20`(1,200) `$420`(2,400) `$4,020`(4,1800) `$420`(2,400) `$4.20`(3,400) `$4.20`(3,1800) `$4.20`(5,1800) `$4.2`(4,200) `$4`(2,200) `$`(1,200) as `value`(cursor, delay).

## Verification
- Digits slide to make room on a middle insert; a thousands comma appears at `$4,020`.
- Caret blinks and slides to each edit position, sitting after the character before it.
- Reduced motion: shows `$`, caret still. Text is real DOM text.

## Shared files

Also create these helper files, because the component imports them (do not inline copies):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
