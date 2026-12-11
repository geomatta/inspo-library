# Rolling invoice total: AI spec

## What this is
A wrapper, not a re-implementation. The rolling digits come from `@kitlangton/rolling-number@0.4.1` (`RollingNumber` from `@kitlangton/rolling-number/react`). Do not rebuild the wheels. Source example: "Invoice" on https://rolling.kitlangton.dev/.

## Anatomy
- `index.tsx` (`'use client'`): `Invoice` renders an `<article>` with a heading, a document row (inline SVG + title + description), the total row (label + `RollingNumber`) and a `Segmented` currency switch.
- `Segmented`: a `role="group"` of `<button aria-pressed>`. One absolutely placed pill gets `translateX(offsetLeft)` and `width` in a layout effect. `data-live` is set after the first frame so mount does not slide. A CSS transition on transform and width (`invoice.css`) moves it.
- Currency format: `format={{ style: 'currency', currency }}`. The library rolls symbol, grouping and decimals.
- Animation flag: `animated` is true when the click came from a pointer (`event.detail > 0`), false from the keyboard.

## Test data vs component
Component: layout, style, behaviour, typed props. Test data in `demo.tsx` only: INV-0042, Design services, Total, 1987.65, USD/EUR/JPY/GBP, "Invoice currency".

## States
Selected code, animated or instant, first placement (no slide).

## Accessibility
- The library renders a real semantic value (screen reader and selectable text) plus an aria-hidden animated layer. Keep both.
- Switch buttons: native `<button>`, `aria-pressed`, visible focus outline, 44 px height, group labelled by `switchLabel`.
- Heading level via `headingAs`; the card is labelled by its heading.
- Reduced motion: the library skips rolling; `motion-reduce` and a media query remove the pill and colour transitions. Keyboard selection is instant.
- WCAG 2.2 AA contrast: `text-muted` on `surface-raised` and `surface`.

## SEO and GEO
The total is plain text in the DOM through the library. Heading and labels are real text. `id` is stable per instance (`invoice-<useId>`). No JSON-LD hook (an invoice has no public schema use here).

## Animation
Library owns the roll (duration prop, default 500 ms). Pill and label colours: transform, width and colour only, `duration` (500 ms; colour 0.5 x), easing the source's critically damped spring (Kit Langton, MIT, https://github.com/kitlangton/rolling-number), re-implemented in `../_shared/spring.ts`: x(t) = target + (d + (v + 10 d) t) e^(-10 t), t from 0 to 1 over `duration` (default 500 ms), d = from - target, v = start velocity, 49 samples, played as a CSS `linear(...)` easing (`--invoice-ease`), interruptible (a new target retargets from the current position).

## Tokens
Project: `color-foreground`, `color-muted`, `color-surface`, `color-surface-raised`, `color-accent`, `radius-card`, `radius-control`, `text-xs`, `text-sm`, `font-mono`, `font-weight-regular`, `font-weight-medium`. Demo container: `rounded-panel`, `border-border`.
Own variables: `--invoice-total-size` (1.875rem, measured from the source 30 px), `--invoice-segment-height` (2.75rem), `--invoice-duration` (500ms).

## Optimization
No dependency beyond the library. Only the client island uses state. The layout effect reads layout once per selection.

## Variations (document only)
- Locale switch: pass `locales` from state.
- Other amounts: change `amount`, the library rolls.
- Flap look: pass `mode="flap"` to `RollingNumber`.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/rolling-number/_shared/spring.ts`: `spring`, `springEasing`, `sample`, `animateNow` and `Track`: the source's critically damped spring and its Track helper, re-implemented from the MIT source of @kitlangton/rolling-number (Kit Langton), with the credit in the file header.
