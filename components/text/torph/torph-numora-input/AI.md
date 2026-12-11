# Torph: numora input, AI spec

## What this is
A wrapper over `torph@0.2.0` (`TextMorph` from `torph/react`, default morph, `cursorIndex` and `locale` props) and `numora@5.0.0` (`NumoraInput`). Do not rebuild the morph or the formatting. Source demo: "NumoraField" on https://torph.lochie.me/examples.

## Anatomy
- `label` root (`data-part="torph-numora-input-field"`): relative, inline flex, full width, 28 px semibold, text cursor. Pointer down marks the demo as taken.
- `TextMorph` (`torph-numora-input-display`): shows the field's value (or `emptyText` at 50 percent opacity). `aria-hidden`, `pointer-events: none`, `white-space: pre`. `cursorIndex` is the input's caret.
- Host `div` (`torph-numora-input-host`): absolute, fills the label. `NumoraInput` mounts a real `<input>` in it. The input is transparent, with an accent caret, so the morph shows through.
- Underline: `::after` rule below the field, 1 px border colour; 2 px accent on focus.
- State: `value`, `caret`, `typed` (script length shown), `taken` (user took over).
- Numora options: `formatOn: FormatOn.Change`, `decimalMaxLength: 2`, `locale: true`. The input gets `aria-label` and `inputmode="decimal"`.
- Script: `setTimeout` per character (220 ms), hold 1800 ms on the full value, then clear and restart. A key press in the field or a pointer down stops it. Focus alone does not (Safari focuses the field when the script sets its caret).

## Test data vs component
Component: layering, style, caret hand-off, typed props. Test data in `demo.tsx` only: label "Amount" and script `1234567.89`.

## States
Empty (dimmed "0"), typing by itself, held, taken (user types), focus (2 px accent underline).

## Accessibility
The animated display is `aria-hidden`; the real input has an `aria-label` and `inputmode="decimal"`, so assistive tech reads and edits the actual field. Full keyboard support is the native input. Visible focus: the underline grows to 2 px accent (the transparent input has no outline). Reduced motion: the whole script value is set at once and the library handles the morph. The self typing stops on the first key press or tap; it runs only if `script` is given.

## SEO and GEO
The value is not plain text in the DOM (the display is `aria-hidden`, the input value is not indexed). This is a form control, not content.

## Animation
Morph: library. Underline: `background-color` and `height` 150 ms, none under reduced motion. Script is timer driven, one timer at a time.

## Tokens
Project: `color-foreground`, `color-border-strong`, `color-accent`, `color-accent-foreground`, `font-weight-semibold`.
Own variable: `--torph-numora-input-size` (1.75rem, source 28 px).

## Optimization
One small client island. Extra dependencies: `torph` and `numora`. Numora is destroyed and the input removed on unmount.

## Variations (document only)
- Other locale: pass a locale tag to numora instead of `locale: true` and the same tag to `TextMorph`.
- Currency prefix or suffix: render it next to the label, outside the morph.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
