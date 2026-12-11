# Torph: rating slider, AI spec

## What this is
A wrapper over `torph@0.2.0` (`TextMorph`) and `web-haptics@0.0.6`. Do not rebuild the morph. Source example: "RatingSlider" on https://torph.lochie.me/examples.

## Anatomy
- Root `div[data-torph-rating-slider]` (256 px max, 36 px high pill).
- `[data-part=input]`: native `input type=range`, invisible, 44 px thumb, on top (z-index 2). Takes pointer, touch and keyboard.
- `[data-part=rail]` (inset 22 px each side): `[data-part=dot]` per rating (7 px, `data-covered`), and `[data-part=pin]` at `left: i / last * 100%` (`data-side` right or left) holding `[data-part=word]` (with the `TextMorph`, coloured by tone) and `[data-part=face]` (44 px circle, tone background, SVG eyes and mouth).
- Fixed-step loop (`useMotionLoop`, from `components/text/_shared/use-motion-loop.ts`) at 60 Hz, parks when still. Ref state: `pop`, `vel`, `mood`, `curve`.
- `choose(next)`: sets a kick (vel +0.09 or -0.09, pop 0.225), mood = next / last, state, `onChange`, haptic `selection`.
- Step: `vel = (vel - pop * 0.24) * 0.58; pop += vel; curve += (mood - curve) * 0.16`.
- Paint: face `translate(-50%, -50%) scale(1 + pop * 0.22) rotate(pop * 5deg)`; mouth `d` = `M7.8 15.2Q12 y 16.2 15.2` with `y = 15.2 + (curve * 2 - 1) * 4.4`.
- Word side: right when `rating <= last / 2`, else left. Dots the word covers fade (`data-covered`, measured with a `ResizeObserver`).
- Idle: every `interval` ms advance one step (wraps) until the user moves the slider.

## Test data vs component
Component: layout, style, physics, typed props. Test data in `demo.tsx` only: the five words and tones.

## States
Idle cycling, user-driven, face popping, word on the right, word on the left (last two stops).

## Accessibility
Native range input: arrow keys, Home, End, PageUp, PageDown, touch and screen readers work. `aria-label` plus `aria-valuetext` (the word). The face, dots and SVG are `aria-hidden`. Torph keeps an accessible copy of the word. Focus shows as a ring on the face. Thumb is 44 px. Tone is not the only signal: the word changes. Reduced motion: no idle cycle, no pop, CSS transitions off, Torph skips its morph.

## SEO and GEO
The current word is real text in the DOM. It is a control, not content; the value is exposed as `aria-valuetext`.

## Animation
Morph: library. Face: `transform` from the loop. Pin: `left` transition 460 ms `cubic-bezier(0.34, 1.28, 0.5, 1)`. Word: `transform` and `color`. No per-frame React render. Loop parks when still.

## Tokens
Project: `color-surface-sunken`, `color-surface-raised`, `color-muted`, `color-foreground`, `radius-pill`, `font-sans`, `font-weight-semibold`, `text-base`.
Own variables: `--torph-rating-slider-max-width` (16rem), `--torph-rating-slider-bg`, `--torph-rating-slider-dot`, `--torph-rating-slider-face-ink` (`#ffffff`, eyes and mouth), `--torph-rating-slider-font-size`, `--torph-rating-slider-focus`. Tone colours come from props.

## Optimization
One client island. Per-frame work writes `transform` and one SVG attribute, no React render. Loop parks at rest.

## Variations (document only)
- Other scales: pass any list of at least two ratings; the mouth maps worst to best.
- Controlled value: lift `rating` into props and drop the idle cycle.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
- `components/text/_shared/use-motion-loop.ts`: `useMotionLoop(setup)`, `FRAME` (1000 / 60) and the `Motion` type (`{ step(): boolean; paint(): void }`): a fixed-step requestAnimationFrame loop that sleeps when `step` returns false and returns a function that wakes it.
