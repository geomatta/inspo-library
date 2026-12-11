# Rolling number: upload progress, AI spec

## What this is
A wrapper over `@kitlangton/rolling-number@0.4.1` (`RollingNumber`). Do not rebuild the rolling. Source example: "Upload" on https://rolling.kitlangton.dev/.

## Anatomy
- `article` card: `h2`, file row (line SVG file icon, name, meta, rolling percent), 3 px bar, two buttons.
- `index.tsx` (`'use client'`) imports `@kitlangton/rolling-number/styles.css`.
- Number format: `{ style: 'percent', maximumFractionDigits: 0 }`, value 0 to 1.
- State: `{ value: number, animated: boolean }`. Chunk: `Math.min(1, value + chunk)`. Restart: 0. `animated = event.detail > 0`.
- Bar: span with `transform: scaleX(value)`, origin left, `transition: none` when not animated.

## Test data vs component
Component: layout, style, behaviour, typed props. Test data in `demo.tsx` only: title, file name, size, start 0.64, button text.

## States
Idle (progress under 100 percent), done (chunk button disabled, text from `doneLabel`), restart returns to 0.

## Accessibility
Library renders sr-only semantic value plus aria-hidden animated layer. Keep both. The bar is aria-hidden because the percent text carries the value. Buttons are real `button`s, 44 px min height, visible focus, disabled state at 100 percent. Reduced motion: library handles the number; the bar uses `motion-reduce:transition-none`.

## SEO and GEO
Percent is plain text in the DOM. Heading level is `h2`, change it to fit the page.

## Animation
Number: library. Bar: `transform` only, duration from `duration`, easing the source's critically damped spring (Kit Langton, MIT, https://github.com/kitlangton/rolling-number), re-implemented in `../_shared/spring.ts`: x(t) = target + (d + (v + 10 d) t) e^(-10 t), t from 0 to 1 over `duration` (default 500 ms), d = from - target, v = start velocity, 49 samples, played as a CSS `linear(...)` easing (`springEasing(duration)` in `spring.ts`). Interruptible (CSS transition retargets). None when `animated` is false or reduced motion.

## Tokens
Project: `color-surface-raised`, `color-surface-sunken`, `color-border`, `color-foreground`, `color-muted`, `color-accent`, `radius-panel`, `radius-control`, `radius-pill`, `text-xs`, `text-sm`, `font-weight-medium`, `tracking-tight`.
Own variables: `--upload-progress-number-size` (default 2rem, measured 32 px), no spring variable: the easing is computed from `duration`.

## Optimization
One small client island. Only the library as extra dependency. Bar animates `transform`.

## Variations (document only)
- Real upload: call `onProgress` consumers from a fetch/XHR progress event and pass the value in as a controlled prop.
- Different step size: pass `chunk`.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/rolling-number/_shared/spring.ts`: `spring`, `springEasing`, `sample`, `animateNow` and `Track`: the source's critically damped spring and its Track helper, re-implemented from the MIT source of @kitlangton/rolling-number (Kit Langton), with the credit in the file header.
