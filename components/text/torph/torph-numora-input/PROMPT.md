# Prompt: amount input with morphing digits

Build `NumoraField` (React, TypeScript, Tailwind, `'use client'`) using the real libraries `torph@0.2.0` (MIT) and `numora@5.0.0`. Do not re-create the morph or the number formatting.

1. `pnpm add torph@0.2.0 numora@5.0.0`. Import `TextMorph` from `torph/react` and `NumoraInput`, `FormatOn` from `numora`.
2. Root `label`: relative, inline flex, items centred, full width, text 28 px, weight 600, text cursor. A 1 px rule under it (0.75 rem below the box) as an `::after` in `numora-input.css`, selected by `data-part`; on `:focus-within` it becomes 2 px accent.
3. Inside the label, in order: a `TextMorph` with `cursorIndex={caret}`, `locale={Intl.NumberFormat().resolvedOptions().locale}`, `aria-hidden`, `pointer-events: none`, `white-space: pre`, opacity 1 when there is a value and 0.5 when empty, content `value || "0"`. Then a host `div` positioned absolute, inset 0.
4. In an effect: `new NumoraInput(host, { formatOn: FormatOn.Change, decimalMaxLength: 2, locale: true, onValueChange })`. Set `aria-label` (from the `label` prop) and `inputmode="decimal"` on `numora.element`. `onValueChange` and a `sync` helper copy `input.value` and `input.selectionStart` into state. On cleanup call `numora.destroy()` and remove the input.
5. The input is transparent: width and height 100 percent, no border, padding, margin, shadow or outline, `font: inherit`, `color: transparent`, accent `caret-color`, transparent placeholder.
6. Optional script: with `script` given, type it one character at a time (220 ms) using `numora.setValue(script.slice(0, n))`, hold 1800 ms on the full value, then clear and repeat. Stop for good when the user presses a key in the field or presses a pointer on the label (`taken`). Do not stop on focus. Reduced motion: set the full value at once, no loop.
7. Props: `label`, `script`, `typeMs`, `holdMs`, `decimalMaxLength`, `emptyText`, `className`. Expose `--torph-numora-input-size` (1.75rem).
8. Demo (test data): label "Amount", script `1234567.89`, in a neutral container (raised surface, border, panel radius, padding 24 px 32 px).

Use only project tokens. No default Tailwind palette.

## Verification
- It types 1,234,567.89 with grouping appearing as digits arrive and the digits morph; after a hold it clears and restarts.
- Pressing a key or tapping stops the script; typing then formats live with two decimals max and the digits morph.
- The caret in the real input lines up with the displayed glyphs. Focus shows a 2 px accent underline.
- Reduced motion: full value, no typing. 375 px: no overflow.

## Shared files

Also create these helper files, because the component imports them (do not inline copies):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
