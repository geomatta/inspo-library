# Rolling number: event stream, AI spec

## What this is
A wrapper over `@kitlangton/rolling-number@0.4.1` (`RollingNumber`). Do not rebuild the rolling, the wheels or the blur. Source example: "Event stream" on https://rolling.kitlangton.dev/.

## Anatomy
- `article` card: `h2` title, decorative ledger SVG (top right, aria-hidden), label, `RollingNumber`, two text buttons.
- `index.tsx` (`'use client'`) imports `@kitlangton/rolling-number/styles.css`.
- State: `{ value: bigint, animated: boolean }`. `animated` is `event.detail > 0`.

## Test data vs component
Component: layout, style, behaviour, typed props. Test data in `demo.tsx` only: title, labels, start id 9007199254740993n.

## States
Click: digits roll up or down. Keyboard Enter or Space: `detail` is 0, so the value jumps with no animation.

## Accessibility
The library renders an sr-only semantic value plus an aria-hidden animated layer. Keep both. Buttons are real `button` elements, min height 44 px, visible focus outline, aria-labels via props. Reduced motion is handled by the library.

## SEO and GEO
The number is plain text in the DOM (sr-only value). Heading `h2` is a prop, so the host picks the level. Add an `id` through `className` wrapper if you need a stable anchor.

## Animation
The library owns it (transform, opacity, spring). Default 500 ms. `animated=false` skips it.

## Tokens
Project tokens: `color-surface-raised`, `color-border`, `color-foreground`, `color-muted`, `color-accent`, `radius-panel`, `radius-control`, `text-xs`, `font-weight-medium`, `tracking-tight`.
Own variable: `--event-stream-number-size`, default `clamp(0.9375rem, 2vw, 1.375rem)` (measured from the source).

## Optimization
One small client island. The library is the only extra dependency. It pauses offscreen numbers.

## Variations (document only)
- Drive the value from a stream: lift `value` out and pass it in as a prop.
- Add a locale switch: pass `locales`.
