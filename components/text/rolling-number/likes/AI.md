# Likes (rolling number): AI spec

## What this is
A wrapper around `@kitlangton/rolling-number@0.4.1` (`RollingNumber` from `@kitlangton/rolling-number/react`). Do not rebuild the rolling digits. This file adds only the tap and hold interaction and the heart motion.

## Anatomy
- `index.tsx` (`'use client'`): `Likes`, imports the library CSS.
- Card `article` > `h2` title > heart `button` (inline SVG) + `RollingNumber` > hint `span role="status"`.
- Phases: `idle`, `charging` (pointer down), `ready` (held `chargeMs`).
- Heart motion uses WAAPI `element.animate` (transform, filter), never layout properties.

## Behaviour
- Pointer down: capture the pointer, start charge. Heart shakes and grows over `chargeMs` (31 keyframes). At `chargeMs` it jitters fast and turns `--likes-ready-color`.
- Release inside the button: add 1, or a random amount in `superRange` if held long enough. Release outside, pointer cancel, lost capture, blur, Escape, tab hidden: cancel with no like.
- Click without pointer press (keyboard Enter, `event.detail === 0`) adds 1 without animation.
- Space held acts as a hold, without motion.
- Heart springs from scale 0.72 (like) or 1.4 (super) to 1 over `duration` with the source's critically damped spring (Kit Langton, MIT, https://github.com/kitlangton/rolling-number), re-implemented in `../_shared/spring.ts`: x(t) = target + (d + (v + 10 d) t) e^(-10 t), t from 0 to 1 over `duration` (default 500 ms), d = from - target, v = start velocity, 49 samples, played as a CSS `linear(...)` easing (`springEasing(duration)` as the WAAPI easing).

## Test data vs component
Component: layout, style, behaviour, props. Test data: title, `initialValue`, all copy in `labels`: in `demo.tsx` only.

## Accessibility
- Button has an accessible name and `aria-describedby` to the status hint.
- The library renders a `.rn-semantic` sr-only value and an `aria-hidden` animated layer. Keep both.
- Tap target 56 px. Visible focus ring (`accent`). Forced-colors border.
- `prefers-reduced-motion`: `animated` false on the number, no heart animation, charge cancels on change.

## SEO and GEO
The count is plain text in the DOM (library semantic span) with a stable `id` (`<useId>-count`). Hint text is plain text.

## Animation
Library owns the roll (spring, motion blur). Heart: transform and filter only, interruptible (every start cancels the previous effect).

## Tokens
Project: `color-surface-sunken`, `color-surface-raised`, `color-border`, `color-foreground`, `color-muted`, `color-accent`, `color-danger`, `radius-panel`, `radius-round`, `text-xs`.
Own variables: `--likes-ready-color` (default `var(--color-danger)`), `--likes-number-size` (default `2.25rem`).

## Optimization
Library CSS and JS are small and client only. No per-frame work in our code. Offscreen numbers pause in the library.

## Variations (document only)
- Different super range or hold time: `chargeMs`, `superRange`.
- Persist likes: use `onLike`.
- Flap style: pass `mode="flap"` to `RollingNumber` in `index.tsx`.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/rolling-number/_shared/spring.ts`: `spring`, `springEasing`, `sample`, `animateNow` and `Track`: the source's critically damped spring and its Track helper, re-implemented from the MIT source of @kitlangton/rolling-number (Kit Langton), with the credit in the file header.
