# Shop price card: AI spec

## What this is
A thin wrapper around `@kitlangton/rolling-number@0.4.1` (MIT, Kit Langton). Do not rebuild the rolling digits, reels or blur. Source example: the Shop card on <https://rolling.kitlangton.dev/>.

## Anatomy
- `index.tsx` (`'use client'` only for the click handler type): `ShopPrice`. An `article` with an `h2` heading, a decorative art box (98 px, `aria-hidden`), `strong` name, `span` detail, a Buy `button`, and an optional slot (`children`) pushed to the bottom with `mt-auto`.
- `onBuy(pointer)` receives `event.detail > 0`. Keyboard activation gives `false`: the host passes it to `animated` so keys do not trigger the roll.

## Test data vs component
Component (`index.tsx`): layout, style, behaviour, typed props. Test data (`demo.tsx` only): "Shop", "Studio tee", "Washed black · $125", "Buy", the shirt SVG, the $125 step, the starting total 8240, and the `RollingNumber` in the slot.

## States
Default. Hover and active colours on the button. Focus-visible outline. No loading or disabled state in the source.

## Accessibility
The library renders an sr-only semantic text value plus an `aria-hidden` animated layer. Keep both. Do not wrap the number in `aria-hidden`. The button has an accessible name (`buyAriaLabel`, for example "Buy Studio tee"). The art is decorative. Visible focus on interactive parts, 44 px tap targets. Reduced motion: `animated` is false, so the value shows as plain text.

## SEO and GEO
Real text in the DOM (the semantic value). Plain factual wording, for example "Time on this page: 1,234 ms". No canvas text, no layout shift: the library measures slots and keeps width stable.

## Animation
The library owns the roll (transform and opacity, spring easing from `duration`, interruptible, retargets from current speed). The component only passes `duration`, `motionBlur`, `animated`.

## Tokens
Project tokens: `color-foreground`, `color-muted`, `color-border`, `color-accent`, `color-surface-raised`, `color-surface-sunken`, `radius-panel`, `radius-card`, `radius-control`, `text-xs`, `text-sm`, `font-weight-medium`.
Own CSS variables: `--shop-price-width` (default 28rem).

## Optimization
Server-safe parts stay small: `'use client'` is needed only for state and effects. No dependency beyond the library. shop-price0

## Variations (document only)
shop-price1
