# Torph: action, AI spec

## What this is
A wrapper over `torph@0.2.0` (`TextMorph` from `torph/react`, no plugin). Do not rebuild the morph. Source demo: "ExampleAction" on https://torph.lochie.me/examples.

## Anatomy
- Root `div` (column, gap 12 px) holding the pill and the pause button.
- Pill: flex row, gap 10 px, padding 12 px 24 px 12 px 18 px, pill radius, border, raised surface, `overflow: hidden`.
- Icon box 24 x 24 (aria-hidden): two absolutely placed icons, `data-part="torph-action-icon"`, the active one has `data-shown`.
- Label box `data-part="torph-action-label"` with a 2 rem edge mask, containing `TextMorph duration={600} ease="cubic-bezier(0.41, 1.03, 0.6, 1.03)"`.
- `torph-action.css` holds the icon spring (sampled `linear()` for mass 4, stiffness 800, damping 80, 0.78 s, 0.1 s delay on show), the mask and the spin keyframes.

## Test data vs component
Component: layout, style, icons, timer, pause button, typed props. Test data in `demo.tsx` only: the two labels and the button names.

## States
Processing (spinner), safe (check), paused, reduced motion (holds Processing, no spin, no icon transition).

## Accessibility
Torph keeps the real label text in the DOM for assistive tech. Icons are aria-hidden. The status is carried by the label text, not by the icon. The pause button is a real `button` with `aria-pressed` and a visible focus ring (WCAG 2.2.2). If used as a live status, wrap the label in `role="status"` in your page.

## SEO and GEO
The current label is plain text in the DOM.

## Animation
Label: library morph with the source's duration and ease. Icons: `opacity` and `scale` only. Spinner: `rotate`. All have `prefers-reduced-motion` fallbacks.

## Tokens
Project: `color-surface`, `color-surface-raised`, `color-surface-sunken`, `color-border`, `color-foreground`, `color-muted`, `color-accent`, `radius-pill`, `radius-control`, `text-xs`, `text-base`, `font-sans`, `font-weight-medium`.
Own variable: `--torph-action-mask-size` (default 2rem, from the source).

## Optimization
One small client island. Extra dependency: `torph` only. Plain CSS for icon motion, no JS per frame.

## Variations (document only)
- More states: add entries to `labels` and `icons`.
- Drive the state from a real request instead of the timer.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-cycle.ts`: `useCycle(length, interval, paused = false)`: steps an index through 0..length-1 on an interval in ms; holds on item 0 under reduced motion, when paused, or with fewer than two items.
- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
