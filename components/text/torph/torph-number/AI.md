# Torph: number typing, AI spec

## What this is
A wrapper over `torph@0.2.0` (`TextMorph` from `torph/react`, no plugin, with the `cursorIndex` prop). Source demo: `ExampleNumber` on https://torph.lochie.me/examples. Do not rebuild the morph.

## Anatomy
- `div[data-torph=number]` frame: flex, centred, min height 8 rem, padding `0 0.625rem 1rem`, 40 px, weight 600.
- `[data-part=line]`: relative wrapper holding `<TextMorph cursorIndex={step.cursor}>{step.value}</TextMorph>`, a hidden measure span and the caret.
- Measure span: absolute, `visibility: hidden`, `white-space: pre`, `font: inherit`, contains `value.slice(0, cursor)`. A layout effect reads its right edge minus the line's left edge as the caret x.
- Caret: absolute, 1 px by 0.95em, vertically centred, `left` set from the measure, `transition: left 0.3s ease`, 1 s `step-start` blink.
- Script: steps `{ value, cursor, delay }`. A timeout advances after the current step's `delay`, looping.

## Test data vs component
Component: layout, caret measuring, script player, typed props. Test data in `demo.tsx` only: the 14 steps ($, $2, $20, $20, caret moves, $420, $4,020, $4.20 ... back to $).

## States
Typing, caret jump with no text change, insert in the middle, delete. Reduced motion: first step held.

## Accessibility
Torph keeps a text copy of the value and marks its animated layer aria-hidden, so the current amount reads as text. The caret and measure span are aria-hidden. Optional `role="group"` with a label. Nothing is focusable. The loop is a demo: for a real input use a real `input` and feed its value and `selectionStart` to the morph. Reduced motion: no script, no blink, no slide.

## SEO and GEO
The amount is real text.

## Animation
Library: the morph. Wrapper: caret `left` transition (0.3 s ease) and blink, both off under reduced motion.

## Tokens
Project: `color-foreground`, `color-surface`, `color-surface-raised`, `color-border`, `font-sans`, `radius-panel`, `radius-card`.
Own variables: `--torph-number-size` (2.5 rem), `--torph-number-height` (8 rem), `--torph-number-caret` (foreground at 55 percent).

## Optimization
One client island. One timeout at a time. One layout measure per step. Only `torph` as extra dependency.

## Variations (document only)
- Drive from a real `input`: pass `value` and `selectionStart` instead of the script.
- Other formats: any string works, for example `1,024.50`.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
