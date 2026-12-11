# Prompt: Rating slider with a face and a morphing word

Build `RatingSlider` (React, TypeScript, Tailwind project tokens, `'use client'`) using `torph@0.2.0` and `web-haptics@0.0.6`. Do not re-create the morph.

1. `pnpm add torph@0.2.0 web-haptics@0.0.6`. Use `TextMorph` from `torph/react` and `useWebHaptics` from `web-haptics/react`.
2. Root: width 100%, max 256 px, height 36 px, pill radius, sunken surface. Rail inset 22 px left and right. One 7 px muted dot per rating at `left: i / last * 100%`, opacity 0.5.
3. Native `input type=range` (min 0, max last, aria-label, `aria-valuetext` = word) absolutely positioned over the root (`inset: -4px 0`), invisible, 44 px thumb, z-index 2.
4. Pin at `left: rating / last * 100%` (transition left 460 ms `cubic-bezier(0.34, 1.28, 0.5, 1)`). Face: 44 px circle, background = tone (transition 380 ms `cubic-bezier(0.19, 1, 0.22, 1)`), SVG viewBox 24 with eyes at (8.8, 9.4) and (15.2, 9.4) r 1.5 and a mouth path, white strokes 1.7 round. Word: 16 px semibold, colour = tone, at `translate(26px, -50%)` from the face centre; when `rating > last / 2` flip to `translate(calc(-26px - 100%), -50%)`. Content `<TextMorph>{word}</TextMorph>`.
5. Mouth path: `M7.8 15.2Q12 y 16.2 15.2`, `y = 15.2 + (curve * 2 - 1) * 4.4`, `curve` glides to `rating / last` (0.16 per step).
6. Physics (fixed 60 Hz loop, parked when still): on change set `vel = 0.9 * (up ? 0.1 : -0.1)`, `pop = 0.225`; step `vel = (vel - pop * 0.24) * 0.58; pop += vel`; paint face `translate(-50%, -50%) scale(1 + pop * 0.22) rotate(pop * 5deg)`.
7. Dots under the word fade out (`data-covered`, opacity 0, 160 ms; back in 320 ms with a 140 ms delay): a dot is covered when `away === 0` or `away > 0 && away * stepPx < 26 + wordWidth`, where `away` is the index distance in the word direction. Recompute with a `ResizeObserver`.
8. Haptic `selection` on each change. Idle: every 1800 ms advance one rating (wrap) until the user moves the input or reduced motion is on.
9. Focus: the input is invisible, so draw a 2 px ring on the face when the input has `:focus-visible`.
10. Props: ratings `{ word, tone }[]`, label, initialIndex, autoPlay, interval, onChange, className. Own variables `--torph-rating-slider-*`.
11. Demo (test data): Abysmal, Awful, Alright, Amazing, Astonishing with darker tones (`#b42318`, `#b54708`, `#8a5a00`, `#1d4ed8`, `#1f7a4d`), start index 2, in a raised panel.

Use only project tokens (tones come from props). No default Tailwind palette.

## Verification
- Idle: the face steps along, the word morphs (Alright to Amazing to Astonishing to Abysmal), the face pops and the mouth bends.
- Last two stops: the word sits left of the face. Dots under the word fade.
- Drag or arrow keys move the slider; the cycle stops. Focus ring visible on the face.
- Reduced motion: no cycle, no pop. 375 px: no overflow.

## Shared files

Also create these helper files, because the component imports them (do not inline copies):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
- `components/text/_shared/use-motion-loop.ts`: `useMotionLoop(setup)`, `FRAME` (1000 / 60) and the `Motion` type (`{ step(): boolean; paint(): void }`): a fixed-step requestAnimationFrame loop that sleeps when `step` returns false and returns a function that wakes it.
