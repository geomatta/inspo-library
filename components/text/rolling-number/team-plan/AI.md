# Team plan (rolling number): AI spec

## What this is
A wrapper around `@kitlangton/rolling-number@0.4.1` (`RollingNumber` from `@kitlangton/rolling-number/react`). Do not rebuild the rolling digits. This file adds the seats slider, the avatar stack and the suffix glide.

## Anatomy
- `index.tsx` (`'use client'`): `TeamPlan`. `team-plan.css`: avatar and "+N" transitions.
- Card `article` > `h2` > avatar stack (`aria-hidden`, `maxAvatars` avatars + "+N" counter) > price row (`RollingNumber` currency + suffix span) > seat row (`label`, `output` with `RollingNumber`, range `input`).
- Price = seats x `pricePerSeat`, formatted with `Intl` currency, 0 fraction digits. "+N" = max(0, seats - `maxAvatars`).

## Behaviour
- Slider `onChange` sets `{ value, animated }`. `animated` is true only while a pointer is down. Keyboard or blur clears it, so key repeat jumps.
- Avatars toggle `data-present`; CSS transitions width, margin, border, transform, opacity on `--team-plan-duration` and `--team-plan-ease`.
- Suffix: a `ResizeObserver` on the price box. On a width change a `Track` (from `../_shared/spring.ts`, ported from the source's `src/track.ts`) plays `spring(current offset + old width - new width, 0, current velocity, duration)` as a `translateX` and keeps velocity on interruption. Spring: the source's critically damped spring (Kit Langton, MIT, https://github.com/kitlangton/rolling-number), re-implemented in `../_shared/spring.ts`: x(t) = target + (d + (v + 10 d) t) e^(-10 t), t from 0 to 1 over `duration` (default 500 ms), d = from - target, v = start velocity, 49 samples, played as a CSS `linear(...)` easing. Skipped (offset reset to 0) when not animated or reduced motion.

## Test data vs component
Component: layout, style, behaviour, props. Test data: title, suffix, label, price per seat, currency, initial seats: in `demo.tsx` only.

## Accessibility
- Native `input type=range` with `label htmlFor` and an `output`. Min height 44 px, visible focus ring.
- The library renders a `.rn-semantic` sr-only value and an `aria-hidden` animated layer. Keep both. The avatar stack is decorative (`aria-hidden`).
- `prefers-reduced-motion`: `animated` false on all numbers, CSS transitions off, no glide. Forced-colors: avatar ring uses `CanvasText`.

## SEO and GEO
Price, seats and "+N" are plain text in the DOM (library semantic spans). The suffix is plain text next to the price.

## Animation
Library owns the roll. Avatar width and margin transitions follow the source: they are small boxes, so the layout cost is low. Everything else is transform and opacity. All interruptible.

## Tokens
Project: `color-surface-sunken`, `color-surface-raised`, `color-surface`, `color-border`, `color-foreground`, `color-muted`, `color-accent`, `radius-panel`, `radius-round`, `text-xs`.
Own variables: `--team-plan-number-size` (default `2.25rem`), `--team-plan-duration` (set from `duration`), `--team-plan-ease` (set from `duration` to the spring `linear(...)` easing), `--team-plan-avatar-ring` (default `var(--color-surface-sunken)`).

## Optimization
No per-frame work in our code. One ResizeObserver. Library pauses offscreen numbers.

## Variations (document only)
- Plus and minus stepper instead of a slider: call the same `setSeats` with `animated: true` from two buttons (44 px each).
- Several currencies or a locale switch: pass `currency` and `locales`.
- Volume discount: change the price calculation, keep `RollingNumber value`.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/rolling-number/_shared/spring.ts`: `spring`, `springEasing`, `sample`, `animateNow` and `Track`: the source's critically damped spring and its Track helper, re-implemented from the MIT source of @kitlangton/rolling-number (Kit Langton), with the credit in the file header.
