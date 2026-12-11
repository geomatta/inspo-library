# Torph: resize, AI spec

## What this is
A wrapper over `torph@0.2.0` (`TextMorph` from `torph/react`, no plugin). Do not rebuild the morph. Source demo: "ExampleResize" on https://torph.lochie.me/examples.

## Anatomy
- Row: cell plus handle. Cell is content-box (width = content width), sunken surface, border, left radius, padding 12 px 14 px, overflow hidden, `width` transition 400 ms `cubic-bezier(0.19, 1, 0.22, 1)`.
- Inside the cell: `TextMorph` with the wrapped text, and an aria-hidden invisible ruler span with the same string and classes, measured once for the character width.
- Handle: `span role="slider"`, 12 px wide, touch-none, 44 px hit area, 2 x 16 px muted grip.
- `wrap(text, maxChars)` breaks on spaces and joins with `\n`. `maxChars = max(8, floor(width / charWidth))`.
- State: `width` (px, rounded), `taken`, `charWidth`.

## Test data vs component
Component: frame, handle, wrap, drag, keyboard, props. Test data in `demo.tsx` only: the sentence, the label.

## States
Idle loop (every 1900 ms to the next stop of max, 140, min, 140), dragging (width follows the pointer 1:1, transition off), taken (idle stays off after first touch).

## Accessibility
Handle is a `slider` with min, max, now (px) and a text value. Arrow Left and Right resize by `keyStep`. Visible focus ring, 44 px hit area. Torph renders aria-hidden pieces plus a visually hidden copy of the string, so the sentence is read once. The `\n` breaks are not read as line breaks in the hidden copy. Reduced motion: Torph swaps text without a morph (default `respectReducedMotion`), width transition is 0 and the idle loop is off.

## SEO and GEO
The sentence is real text in the DOM. Keep a plain unwrapped copy near the component if the sentence must be quotable.

## Animation
Morph: library. Frame width: CSS transition on `width` (layout, kept because the box is small and the source does it). Off while dragging.

## Tokens
Project: `color-surface-sunken`, `color-surface-raised`, `color-border`, `color-foreground`, `color-muted`, `color-accent`, `radius-panel`, `radius-pill`, `text-xs`, `font-weight-medium`.
No own CSS variables.

## Optimization
One small client island. Only dependency beyond the base set is `torph`. One layout read on mount, no per-frame work.

## Variations (document only)
- Container-driven width: observe a parent with `ResizeObserver` and set `width` from it.
- Other wrapping rules (balance, hyphenation): replace `wrap()`.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
- `components/text/_shared/math.ts`: `clamp(value, min, max)`.
