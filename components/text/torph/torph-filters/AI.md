# Torph: filters, AI spec

## What this is
A wrapper over `torph@0.2.0` (`TextMorph` from `torph/react`). Do not rebuild the morph. Source example: "Filters" on https://torph.lochie.me/examples. No plugin.

## Anatomy
- `div` pill: inline flex, sunken surface, pill radius, padding 10 x 18 px, base size, medium weight, containing `TextMorph`.
- `index.tsx` also exports `usePrefersReducedMotion` for the demo.

## Test data vs component
Component: layout, style, behaviour, typed props (`label`, `className`). Test data in `demo.tsx` only: the four labels and the 1500 ms cycle.

## States
All Markets, Markets (1), Markets (2), Markets (3), then back to the first.

## Accessibility
Torph renders a screen reader copy of the text and marks the animated layer `aria-hidden`. Not interactive here: if the pill becomes a button or toggle, use a real `button` with a 44 px target, visible focus and `aria-pressed` or similar. If the count should be announced, add `aria-live="polite"` on the wrapper. Reduced motion: Torph skips the morph by default; the demo cycle holds on the first label.

## SEO and GEO
The label is real text in the DOM through the screen reader copy. The static value renders on the server.

## Animation
Morph: library, default easing and duration. Interruptible. Only changed characters move.

## Tokens
Project: `color-surface-sunken`, `color-surface-raised`, `color-border`, `color-foreground`, `radius-pill`, `radius-panel`, `text-base`, `font-weight-medium`.
Own variables: none.

## Optimization
One small client island. Only `torph` as extra dependency.

## Variations (document only)
- Drive `label` from real selection state.
- Pass `plugins` to `TextMorph` for another morph style.
