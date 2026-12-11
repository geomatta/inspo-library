# Torph: rating slider

A pill rail with five stops. A face slides along it and a word beside the face morphs from Abysmal to Astonishing as you move. The mouth bends with the mood and the face pops as it lands. Built from the "RatingSlider" example on <https://torph.lochie.me/examples>. No plugin (default text morph).

The morph is done by the real library `torph` by Lochie Axon (MIT), <https://github.com/lochie/torph>. The haptic tick uses `web-haptics`. This folder only wraps them.

## Install

```sh
pnpm add torph@0.2.0 web-haptics@0.0.6
```

## Use

```tsx
<RatingSlider
  label="Rating"
  ratings={[
    { word: 'Abysmal', tone: '#b42318' },
    { word: 'Awful', tone: '#b54708' },
    { word: 'Alright', tone: '#8a5a00' },
    { word: 'Amazing', tone: '#1d4ed8' },
    { word: 'Astonishing', tone: '#1f7a4d' },
  ]}
/>
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `ratings` | none | `{ word, tone }[]`, worst to best, at least 2 |
| `label` | none | Accessible name of the slider |
| `initialIndex` | middle | Start index |
| `autoPlay` | true | Cycle until the first interaction |
| `interval` | 1800 | Idle step time, ms |
| `onChange` | none | Called with the new index |
| `className` | none | Extra classes |

## Test data vs component

The component is layout, style and physics. The five words and their colours live in `demo.tsx`.

## Notes

Use words that share letters (Al, Al, Aig, Anig) so each step has letters to hand over. The demo tones are darker than the source (`#f2453d`, `#ff7a2f`, `#f0b429`, `#3b82f6`, `#34c759`) so the word passes contrast on the light surface. Physics copied from the source: pop stiffness 0.24, damping 0.58, mouth glide 0.16. Styles are in `torph-rating-slider.css`; own variables `--torph-rating-slider-*`. No assets.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
- `components/text/_shared/use-motion-loop.ts`: `useMotionLoop(setup)`, `FRAME` (1000 / 60) and the `Motion` type (`{ step(): boolean; paint(): void }`): a fixed-step requestAnimationFrame loop that sleeps when `step` returns false and returns a function that wakes it.
