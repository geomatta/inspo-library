# Odometer scrub: AI spec

## What this is
A wrapper, not a re-implementation. The wheels come from `@kitlangton/rolling-number@0.4.1` (`RollingNumber` from `@kitlangton/rolling-number/react`). Do not rebuild them. Source example: "Scrub" on https://rolling.kitlangton.dev/.

## Anatomy
- `index.tsx` (`'use client'`): `OdometerScrub` renders an `<article>` with a heading, a metric block (label + `RollingNumber`) and a labelled native `<input type="range">`.
- State: `{ value, animated }`. `animated` equals a ref `scrubbing` that is true between pointer down and pointer up, cancel, blur or key down.
- The library gets `duration = Math.min(duration, 160)` and `format` (unit kilometer, short, no decimals). Short duration plus retargeting from the current speed makes continuous input feel like a physical odometer.
- Blur strength: `--rn-blur` is set on the number wrapper from `--odometer-scrub-blur` (default 2.4).

## Test data vs component
Component: layout, style, behaviour, typed props. Test data in `demo.tsx` only: Scrub, "Odometer · continuous input", the hint text, "Distance", 0 to 120000, 48210.

## States
Idle, pointer drag (animated), keyboard step (instant).

## Accessibility
- Native range input: full keyboard support, `aria-label` from `inputLabel`, visible focus outline, 44 px tall, `touch-action: pan-y` so a horizontal drag moves the thumb.
- The library renders a real semantic value plus an aria-hidden animated layer. Keep both.
- Reduced motion: the library skips rolling.
- Contrast: `text-muted` on the demo `surface-raised`.

## SEO and GEO
The number is plain text in the DOM through the library. Labels are real text. Ids are stable per instance (`useId`).

## Animation
Library owns the roll. Duration capped at 160 ms. Interruptible by design (each input retargets).

## Tokens
Project: `color-foreground`, `color-muted`, `color-accent`, `text-xs`, `font-weight-regular`. Demo container: `rounded-panel`, `border-border`, `bg-surface-raised`.
Own variables: `--odometer-scrub-size` (2.25rem, 36 px as measured in the source), `--odometer-scrub-blur` (2.4, the source value).

## Optimization
No dependency beyond the library. State updates once per input event. No per-frame work in the wrapper.

## Variations (document only)
- Other units or currency: change `format`.
- Controlled value: lift the value and pass it back as `defaultValue` plus `key`, or extend with a `value` prop.
- Text input beside the slider: call the same setter with `animated: true`.
