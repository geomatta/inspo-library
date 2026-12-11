# Torph: earned, AI spec

## What this is
A wrapper over `torph@0.2.0` (`TextMorph` from `torph/react` and `odometer` from `torph/plugins/odometer`). Do not rebuild the roll. Source example: "Earned" on https://torph.lochie.me/examples. Plugin: odometer.

## Anatomy
- `div` column, centred, gap 6 px: `TextMorph` (figure) then a caption `span` (11 px, medium, muted).
- `TextMorph` props: `ease="cubic-bezier(0.42, 0, 0.58, 1)"`, `duration={950}`, `plugins={[odometer()]}` (memoized). Class: 24 px, semibold, line height 1.35, tabular figures.
- State: `earned` seconds-based accrual: `((now - start) / 1000) * (deposit * apy / 31_536_000)`, set every `tickMs` (1000).
- Figure text: `prefix + (deposit + earned).toLocaleString(locales, { 8 fraction digits })`.
- 
## Test data vs component
Component: layout, style, behaviour, accrual, typed props. Test data in `demo.tsx` only: deposit 1204.42172398, apy 0.0418, the caption.

## States
Rest at the deposit (server and first paint), then one change per second; the low digits roll, the high ones rarely.

## Accessibility
Torph renders a screen reader copy of the text and marks the animated layer `aria-hidden`. The copy is not a live region, so the per-second change is not announced; keep it that way. Caption is real text. Reduced motion: accrual does not run, the value stays at the deposit; Torph also skips the morph.

## SEO and GEO
The figure and caption are real text in the DOM. The server renders the deposit, a stable plain value.

## Animation
Roll: library `odometer` plugin, 950 ms, source easing. Updates every second, so each roll finishes before the next. Interruptible.

## Tokens
Project: `color-surface-raised`, `color-border`, `color-foreground`, `color-muted`, `radius-panel`, `font-weight-semibold`, `font-weight-medium`.
Own variables: `--earned-figure-size` (default 1.5rem, measured from the source).

## Optimization
One small client island and one interval (cleared on unmount). The plugin array is memoized. Only `torph` as extra dependency.

## Variations (document only)
- Drive `deposit` from live data and drop the accrual.
- Use `odometer({ trend: 'up' })` so wheels always turn up.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
