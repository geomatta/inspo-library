# Audience (rolling number): AI spec

## What this is
A wrapper around `@kitlangton/rolling-number@0.4.1` (`RollingNumber` from `@kitlangton/rolling-number/react`). Do not rebuild the rolling digits. This file adds the toggle button and the activity bars.

## Anatomy
- `index.tsx` (`'use client'`): `Audience`. `audience.css`: bar transitions.
- Card `article` > `h2` > label + `RollingNumber` > bars `svg` (`aria-hidden`, 240 x 80, `preserveAspectRatio="none"`) > toggle `button`.
- Bars: heights `[20,32,25,46,38,60,72]`, x = 7 + i x 33, width 18, rx 2, last bar full opacity, others 0.3. Inactive `scaleY(.45)`, active `scaleY(1)`, origin bottom.

## Behaviour
- Click toggles between `baseValue` and `viralValue`. `animated` = `event.detail > 0` (false for keyboard).
- `active` = value above `baseValue`: bars rise and the button reads `resetLabel`.

## Test data vs component
Component: layout, style, behaviour, props. Test data: title, label, 23, 5823823, button copy: in `demo.tsx` only.

## Accessibility
- Button text changes with state (no `aria-pressed` needed, the label names the action). 44 px target, visible focus ring, forced-colors border.
- The library renders a `.rn-semantic` sr-only value and an `aria-hidden` animated layer. Keep both.
- `prefers-reduced-motion`: `animated` false, bar transitions off.

## SEO and GEO
The count is plain text in the DOM (library semantic span), with a visible text label next to it.

## Animation
Library owns the roll. Bars animate `transform` only, on `--audience-duration` and `--audience-ease`, interruptible (CSS transitions).

## Tokens
Project: `color-surface-sunken`, `color-surface-raised`, `color-border`, `color-foreground`, `color-muted`, `color-accent`, `radius-panel`, `radius-control`, `text-xs`.
Own variables: `--audience-number-size` (default `2.25rem`), `--audience-duration` (set from `duration`), `--audience-ease` (set from `duration` to the spring `linear(...)` easing, the source's critically damped spring (Kit Langton, MIT, https://github.com/kitlangton/rolling-number), re-implemented in `../_shared/spring.ts`: x(t) = target + (d + (v + 10 d) t) e^(-10 t), t from 0 to 1 over `duration` (default 500 ms), d = from - target, v = start velocity, 49 samples, played as a CSS `linear(...)` easing), `--audience-graphic-color` (default `var(--color-muted)`).

## Optimization
No JS per frame. CSS transitions only. Library pauses offscreen numbers.

## Variations (document only)
- Live feed: drive `value` from your data instead of the button.
- Compact notation (5.8M): pass a `format` with `notation: 'compact'` to `RollingNumber`.
- Different bar data: change `HEIGHTS`.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/rolling-number/_shared/spring.ts`: `spring`, `springEasing`, `sample`, `animateNow` and `Track`: the source's critically damped spring and its Track helper, re-implemented from the MIT source of @kitlangton/rolling-number (Kit Langton), with the credit in the file header.
