# Rolling number: weather, AI spec

## What this is
A wrapper over `@kitlangton/rolling-number@0.4.1` (`RollingNumber`). Do not rebuild the rolling. Source example: "Weather" on https://rolling.kitlangton.dev/.

## Anatomy
- `article` card with `data-temperature-trend` (`none`, `warming`, `cooling`): `h2`, decorative cloud SVG (top right, aria-hidden), city label, rolling temperature, group of two square buttons.
- `index.tsx` (`'use client'`) imports `@kitlangton/rolling-number/styles.css`.
- Format: celsius unit, `signDisplay: 'exceptZero'`, one decimal.
- State: `{ value, animated, trend }`. Minus: `value - step`, trend cooling. Plus: `value + step`, trend warming. `animated = event.detail > 0`.

## Test data vs component
Component: layout, style, behaviour, typed props. Test data in `demo.tsx` only: city, start -4.5, copy.

## States
Start (no tint), warming tint, cooling tint. The sign flips as the value crosses zero and the digits roll.

## Accessibility
Library renders sr-only semantic value plus aria-hidden animated layer. Keep both. Buttons are real `button`s, 44 px square (source 32 px), group has an aria-label, visible focus. Minus sign glyph is aria-hidden; the aria-label names the action. Tint is not the only signal (the number changes). Reduced motion: library handles the roll; the tint transition uses `motion-reduce:transition-none`.

## SEO and GEO
Temperature is plain text in the DOM (sr-only value). Heading `h2`, change to fit the page.

## Animation
Roll: library. Tint: `color` transition at 0.65 x duration with the source's critically damped spring (Kit Langton, MIT, https://github.com/kitlangton/rolling-number), re-implemented in `../_shared/spring.ts`: x(t) = target + (d + (v + 10 d) t) e^(-10 t), t from 0 to 1 over `duration` (default 500 ms), d = from - target, v = start velocity, 49 samples, played as a CSS `linear(...)` easing.

## Tokens
Project: `color-surface-raised`, `color-surface-sunken`, `color-border`, `color-foreground`, `color-muted`, `color-accent`, `color-step-reading`, `radius-panel`, `radius-control`, `text-xs`, `text-base`, `font-weight-medium`, `tracking-tight`.
Own variables: `--weather-number-size` (default 2.25rem, measured 36 px), `--weather-warm` (default `var(--color-accent)`), `--weather-cool` (default `var(--color-step-reading)`). Source values were `#f0dcc0` (warm) and `#c4d8f0` (cool).

## Optimization
One small client island. Only the library as extra dependency.

## Variations (document only)
- Fahrenheit or other units: change the `unit` in the format object.
- Live data: make `value` a controlled prop.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/rolling-number/_shared/spring.ts`: `spring`, `springEasing`, `sample`, `animateNow` and `Track`: the source's critically damped spring and its Track helper, re-implemented from the MIT source of @kitlangton/rolling-number (Kit Langton), with the credit in the file header.
