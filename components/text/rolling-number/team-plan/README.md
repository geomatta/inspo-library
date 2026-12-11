# Team plan (rolling number)

A pricing card. A seats slider changes the monthly price, the seat count and an avatar stack, and every number rolls. Built from the "Team plan" example on <https://rolling.kitlangton.dev/>.

## Install

```sh
pnpm add @kitlangton/rolling-number@0.4.1
```

The component imports `@kitlangton/rolling-number/styles.css` and its own `team-plan.css`. If you split files, import them once.

## Use

```tsx
import { TeamPlan } from './index';

<TeamPlan
  title="Team plan"
  priceSuffix="/ month"
  seatsLabel="Seats"
  pricePerSeat={12}
  currency="USD"
  initialSeats={8}
/>
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `title`, `priceSuffix`, `seatsLabel` | required | Copy |
| `pricePerSeat`, `currency` | required | Price per seat and ISO code |
| `initialSeats` | required | Starting seats |
| `min`, `max` | 1, 24 | Slider range |
| `maxAvatars` | 5 | Avatars before the "+N" counter |
| `duration` | 500 | Roll and transition ms |
| `motionBlur` | true | Blur on digits |
| `locales` | browser | Number format locale |
| `onSeatsChange` | none | Called with the new seat count |
| `className` | none | Extra classes on the card |

## Test data and component

The component is layout, style and behaviour. The title, price, currency and all copy are test data and live in `demo.tsx`.

## Behaviour

Dragging the slider animates. Keyboard steps on the slider jump without animation, so holding an arrow key stays responsive. The "/ month" text glides to follow the price edge when the price gets wider or narrower.

## Accessibility

The library renders a screen-reader value and hides the animated layer. The slider is a native range input with a label and an `output`. Visible focus ring, 44 px slider height. Reduced motion turns off the roll, the avatar transitions and the glide.

## Credit

Library `@kitlangton/rolling-number` by Kit Langton, MIT, <https://github.com/kitlangton/rolling-number>. Demo and example: <https://rolling.kitlangton.dev/>. This wrapper is our own implementation of the example.

No assets. The avatar is an inline SVG line drawing written for this component.

## Spring

Motion outside the library uses the source's critically damped spring, re-implemented in `../_shared/spring.ts` from the MIT-licensed `src/motion.ts` and `src/track.ts` of <https://github.com/kitlangton/rolling-number> by Kit Langton: x(t) = target + (d + (v + 10 d) t) e^(-10 t), t from 0 to 1 over `duration` (default 500 ms), 49 samples, used as a CSS `linear(...)` easing. `spring.ts` also ports the source's `Track` for the price suffix glide. Reduced motion turns it off.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/rolling-number/_shared/spring.ts`: `spring`, `springEasing`, `sample`, `animateNow` and `Track`: the source's critically damped spring and its Track helper, re-implemented from the MIT source of @kitlangton/rolling-number (Kit Langton), with the credit in the file header.
