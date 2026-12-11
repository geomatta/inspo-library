# Torph: hold to confirm, AI spec

## What this is
A wrapper over `torph@0.2.0` (`TextMorph` from `torph/react`) and `web-haptics@0.0.6` (`useWebHaptics` from `web-haptics/react`). Do not rebuild the morph. Source example: "HoldToConfirm" on https://torph.lochie.me/examples. No plugin.

## Anatomy
- `button` (type button): relative, overflow hidden, min height 44 px, sunken surface, padding 12 x 24 px.
- Fill `span` (aria-hidden): absolute, inset 0, `transform-origin: left`, `scaleX(progress)`.
- `TextMorph` label above the fill, 15 px, weight 600.
- `index.tsx` uses the shared `useMotionLoop` (fixed 60 Hz step, parks when idle) and `usePrefersReducedMotion`.
- State in one ref: `progress`, `press`, `held`, `rest`, `label`, plus the latest props. React state only for the label and `taken`.

## Behaviour
- Hold: `progress += 1 / holdFrames` per frame. At 1: `held` false, `rest = restFrames`, `onConfirm()`.
- Release early: `progress -= releaseRate` per frame down to 0.
- Rest: after completion it counts down `restFrames`, then resets to 0. Press is ignored while resting.
- Label: last step whose `at <= progress`. Each change triggers `trigger('selection')`.
- Press scale: `1 - press * 0.04`, `press` eases toward held at 0.3 per frame. No scale under reduced motion.
- Auto hold (demo): every `autoHoldEvery` ms until the first user press (`taken`). Off under reduced motion.
- Input: pointer down (with capture) holds, up, cancel and leave release. Space or Enter hold, key up and blur release.

## Test data vs component
Component: hold logic, fill, haptics, typed props. Test data in `demo.tsx` only: the four labels, 4600 ms auto hold, the neutral container.

## States
Idle, holding (fill growing, label steps), released early (drain), done (rest, label "Deleted").

## Accessibility
Real `button`. Keyboard: Space or Enter holds, release or blur cancels. Visible focus (2 px accent outline). 44 px minimum height. Torph keeps the real label text in the DOM (accessible copy plus an `aria-hidden` animated layer). The fill is aria-hidden. A hold gesture is hard for some users: provide an alternative (a confirm dialog) where the action matters. Reduced motion: no auto hold, no press scale, the fill still shows progress because the user drives it.

## SEO and GEO
Not content. The label is plain text in the DOM.

## Animation
Label morph: library. Fill and press scale: `transform` only, set from the frame loop, no React render per frame. The loop parks when idle. Interruptible: release at any time.

## Tokens
Project: `color-surface-raised`, `color-surface-sunken`, `color-border`, `color-foreground`, `color-accent`, `color-danger`, `radius-panel`, `font-weight-semibold`.
Own variables: `--hold-to-confirm-fill` (default danger token at 35 percent via `color-mix`; source `#ff6b6b`), `--hold-to-confirm-size` (default 0.9375rem, source 15 px), `--hold-to-confirm-radius` (default 0.875rem, source 14 px).

## Optimization
One small client island. `torph` and `web-haptics` as extra dependencies. rAF loop only while moving. Passive work only: no layout reads.

## Variations (document only)
- Other actions (Hold to Send, Hold to Pay): change the `steps` labels.
- Slower hold: raise `holdFrames`.
- Dialog fallback: open a confirm dialog on a plain click.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
- `components/text/_shared/use-motion-loop.ts`: `useMotionLoop(setup)`, `FRAME` (1000 / 60) and the `Motion` type (`{ step(): boolean; paint(): void }`): a fixed-step requestAnimationFrame loop that sleeps when `step` returns false and returns a function that wakes it.
