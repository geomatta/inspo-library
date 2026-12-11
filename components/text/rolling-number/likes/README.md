# Likes (rolling number)

A like button with a rolling count. Tap to add one like. Hold for 900 ms and release for a SUPER LIKE (200 to 500 likes). Built from the "Likes" example on <https://rolling.kitlangton.dev/>.

## Install

```sh
pnpm add @kitlangton/rolling-number@0.4.1
```

The component imports `@kitlangton/rolling-number/styles.css` itself. If you split files, import it once in your app.

## Use

```tsx
import { Likes } from './index';

<Likes
  title="Likes"
  initialValue={1204}
  labels={{
    like: 'Like',
    idle: 'Tap to like. Hold for a SUPER LIKE.',
    charging: 'Charging...',
    ready: 'Release for a SUPER LIKE',
    superLike: (n) => `SUPER LIKE +${n}`,
  }}
/>
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `title` | required | Card heading |
| `initialValue` | required | Starting count |
| `labels` | required | Button name and the four hint texts |
| `chargeMs` | 900 | Hold time that arms a super like |
| `superRange` | `[200, 500]` | Likes a super like adds |
| `duration` | 500 | Roll duration in ms |
| `motionBlur` | true | Blur on digits and heart |
| `locales` | browser | Number format locale |
| `onLike` | none | `(total, added)` after each like |
| `className` | none | Extra classes on the card |

## Test data and component

The component is layout, style and behaviour. The title, the starting count and all copy are test data and live in `demo.tsx`.

## Look and feel

Dark source tile, neutral here: the tile uses `surface-sunken`, the heart button `surface-raised`. The heart turns `--likes-ready-color` (default `danger`) when ready. Digit size is `--likes-number-size` (default 2.25rem).

## Accessibility

The library renders a screen-reader value and hides the animated layer. The hint is a status region. Space holds, Escape cancels. Reduced motion turns off the shake and the roll.

## Credit

Library `@kitlangton/rolling-number` by Kit Langton, MIT, <https://github.com/kitlangton/rolling-number>. Demo and example: <https://rolling.kitlangton.dev/>. This wrapper is our own implementation of the example.

No assets. The heart is an inline SVG path written for this component.

## Spring

Motion outside the library uses the source's critically damped spring, re-implemented in `../_shared/spring.ts` from the MIT-licensed `src/motion.ts` and `src/track.ts` of <https://github.com/kitlangton/rolling-number> by Kit Langton: x(t) = target + (d + (v + 10 d) t) e^(-10 t), t from 0 to 1 over `duration` (default 500 ms), 49 samples, used as a CSS `linear(...)` easing. Reduced motion turns it off.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/rolling-number/_shared/spring.ts`: `spring`, `springEasing`, `sample`, `animateNow` and `Track`: the source's critically damped spring and its Track helper, re-implemented from the MIT source of @kitlangton/rolling-number (Kit Langton), with the credit in the file header.
