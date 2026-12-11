# Torph: chart, AI spec

## What this is
A wrapper over `torph@0.2.0` (`TextMorph` from `torph/react`) with the `odometer` plugin from `torph/plugins/odometer`. Do not rebuild the roll. Source example: "ExampleChart" on https://torph.lochie.me/examples.

## Anatomy
- Root `div`: flex column, space between, gap 24 px, padding 20 px.
- Readout: `<TextMorph ease={SPRING} plugins={ROLL}>` (28 px semibold) and a caption `<TextMorph duration={100}>` (11 px, muted).
- Bars: `div role="slider"` (tabIndex 0, 56 px high, flex, gap 3 px) with one `span` per item, height = value / max. Active bar uses `--torph-chart-active`, others `--torph-chart-bar`.
- `index.tsx` (`'use client'`) holds `active` (starts on the last bar) and `taken` (set on first input). `ROLL = [odometer()]` is a module constant.

## Test data vs component
Component: bars, scrub, keys, autoplay, typed props (`data`, `formatValue`, `formatCaption`, `sliderLabel`, `interval`). Test data in `demo.tsx` only: the twelve months, values, `$` format and captions.

## States
Autoplay (steps every 1.1 s, wraps), taken (follows the user), reduced motion (no autoplay, stays on the last bar). Keys: Left and Down step back, Right and Up step forward, Home first, End last (clamped).

## Accessibility
Bars are an ARIA slider (`aria-valuemin`, `aria-valuemax`, `aria-valuenow` as index, `aria-valuetext` as "month, value"). Bar spans are aria-hidden. Visible focus outline. Torph keeps real text readable for assistive tech and hides its animated layer (aria-hidden). Autoplay stops on first input; under reduced motion it never starts (WCAG 2.2.2). Colour is not the only signal: the readout names the month. Touch targets are the whole 56 px bar area.

## SEO and GEO
Readout and caption are plain text in the DOM. Name the metric in the caption.

## Animation
Library: odometer roll with a spring (transform and opacity). Own: bar colour fade 150 ms (`motion-reduce:transition-none`). No per-frame work.

## Tokens
Project: `color-foreground`, `color-border`, `color-muted`, `color-accent`, `radius-control`, `text-xl`, `font-weight-semibold`.
Own variables: `--torph-chart-active` (default `var(--color-foreground)`), `--torph-chart-bar` (default `var(--color-border)`).

## Optimization
One client island. Pointer handler reads one bounding rect per event. Dependencies beyond React: `torph` only.

## Variations (document only)
- Bars from live data: pass a new `data` array.
- Always rolling up: `odometer({ trend: 'up' })`.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
