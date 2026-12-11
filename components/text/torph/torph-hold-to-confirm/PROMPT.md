# Prompt: hold to confirm button with a morphing label

Build `HoldToConfirm` (React, TypeScript, Tailwind, `'use client'`) using the real libraries `torph@0.2.0` (MIT, by Lochie Axon) and `web-haptics@0.0.6`. Do not re-create the morph.

1. `pnpm add torph@0.2.0 web-haptics@0.0.6`. Import `{ TextMorph } from 'torph/react'` and `{ useWebHaptics } from 'web-haptics/react'`.
2. Button (`type="button"`): relative, overflow hidden, min height 44 px, padding 12 px 24 px, radius 14 px (`--hold-to-confirm-radius`), sunken surface, `touch-action: none`, no text selection, pointer cursor, visible focus outline.
3. Fill: an aria-hidden absolute span, inset 0, `transform-origin: left`, `scaleX(progress)`. Colour `--hold-to-confirm-fill` (default a translucent danger token).
4. Label: `<TextMorph>` above the fill, 15 px, weight 600.
5. Motion: a fixed 60 Hz step loop in `requestAnimationFrame` that parks when idle. State in a ref, written to the DOM by `style.transform`, with `setLabel` only when the label changes.
   - Held: `progress += 1 / holdFrames` (200). At 1: stop holding, rest 70 frames, call `onConfirm`.
   - Released early: `progress -= 0.14` per frame to 0.
   - Press scale `1 - press * 0.04`, `press` eases toward the held state at 0.3 per frame.
   - Label is the last step with `at <= progress`. Each label change calls `trigger('selection')`.
6. Input: pointer down (with `setPointerCapture`) holds, pointer up, cancel and leave release. Space or Enter holds, key up and blur release. Ignore a press while resting.
7. Demo auto hold: every `autoHoldEvery` ms (4600) hold by itself until the first user press. Off under reduced motion. No press scale under reduced motion.
8. Props: `steps`, `holdFrames`, `releaseRate`, `restFrames`, `autoHoldEvery`, `onConfirm`, `className`.
9. Demo (test data, in `demo.tsx` only): steps `0 Hold to Delete`, `0.12 Holding to Delete`, `0.62 Deleting`, `1 Deleted`, `autoHoldEvery` 4600, in a neutral raised-surface panel.

Use only project tokens. No default Tailwind palette.

## Verification
- Every 4.6 s it holds by itself: fill grows over about 3.3 s, label goes Hold to Delete, Holding to Delete, Deleting, Deleted. After a rest it resets.
- Press and hold with a pointer or Space: same. Let go early: the fill drains fast and the label steps back.
- After the first user press the auto hold stops.
- The DOM holds the label as real text; the fill is aria-hidden; focus ring visible; height at least 44 px.
- Reduced motion: no auto hold, no scale.
- 375 px: no overflow.

## Shared files

Also create these helper files, because the component imports them (do not inline copies):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
- `components/text/_shared/use-motion-loop.ts`: `useMotionLoop(setup)`, `FRAME` (1000 / 60) and the `Motion` type (`{ step(): boolean; paint(): void }`): a fixed-step requestAnimationFrame loop that sleeps when `step` returns false and returns a function that wakes it.
