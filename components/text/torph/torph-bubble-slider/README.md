# Torph: bubble slider

A range slider with a value bubble above the thumb. The bubble swings like a pendulum as the value moves, and the digits morph. It autoplays through presets until you touch it. Built from the "BubbleSlider" demo at <https://torph.lochie.me/examples>. It uses the plain `TextMorph` with the default plugin, no extra plugin.

The morph is done by the real library `torph` by Lochie Axon (MIT), <https://github.com/lochie/torph>. Haptic ticks come from `web-haptics`. This folder wraps both and adds the physics.

## Install

```sh
pnpm add torph@0.2.0 web-haptics@0.0.6
```

## Use

```tsx
<BubbleSlider values={[72, 18, 94, 41, 63]} label="Brightness" />
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `values` | none | Presets to cycle, first one is the start value |
| `max` | 100 | Top of the range (bottom is 0) |
| `autoplayMs` | 1700 | Time between presets |
| `format` | `72%` style | Text in the bubble and in `aria-valuetext` |
| `label` | none | Accessible name of the input |
| `onChange` | none | Called with the value when the user moves it |
| `className` | none | Extra classes on the root |

## Test data vs component

The component is track, bubble, physics and behaviour. The presets and the label "Brightness" live in `demo.tsx`.

## Notes

Own variables (all in `bubble-slider.css`): `--torph-bubble-slider-max-width`, `-track`, `-fill`, `-bubble`, `-bubble-text`, `-thumb`, `-thumb-edge`, `-focus`, `-value-size`. Source colours were white on black with a yellow accent. Here they map to project tokens. The source had no visible focus ring; one is added. Reduced motion: no autoplay, no swing. No assets.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
- `components/text/_shared/use-motion-loop.ts`: `useMotionLoop(setup)`, `FRAME` (1000 / 60) and the `Motion` type (`{ step(): boolean; paint(): void }`): a fixed-step requestAnimationFrame loop that sleeps when `step` returns false and returns a function that wakes it.
