# Torph: greetings

A pill that says hello in seven scripts: Latin, Arabic, Cyrillic, Hebrew, Japanese and Devanagari. Each change morphs the letters instead of swapping the text. Built from the "Greetings" example on <https://torph.lochie.me/examples>. It uses no plugin: the default morph.

The morph is done by the real library `torph` by Lochie Axon (MIT), <https://github.com/lochie/torph>. This folder only wraps it.

## Install

```sh
pnpm add torph@0.2.0
```

## Use

```tsx
import { Greetings } from './index';

<Greetings items={['Hello', 'Bonjour', 'مرحبا', 'Привет']} interval={1800} />
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `items` | none | Words to cycle through, in order |
| `interval` | 1800 | Time each word stays, in ms |
| `className` | none | Extra classes on the pill |

Own CSS variables: `--greetings-size` (1rem), `--greetings-pad-x` (1.125rem), `--greetings-pad-y` (0.625rem).

## Test data vs component

The component is the pill, the cycle timer and the reduced motion fallback. The seven words live in `demo.tsx`.

## Notes

Torph sets the text direction per word, so right to left words (Arabic, Hebrew) morph from the right edge. Under reduced motion the pill holds the first word. The pill colours differ from the source (dark pill with white text) and use project tokens. No assets.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-cycle.ts`: `useCycle(length, interval, paused = false)`: steps an index through 0..length-1 on an interval in ms; holds on item 0 under reduced motion, when paused, or with fewer than two items.
- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
