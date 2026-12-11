# Audience (rolling number)

A follower counter with a "Go viral" button. One click jumps the number from 23 to 5,823,823 and the activity bars rise; a second click resets. Built from the "Audience" example on <https://rolling.kitlangton.dev/>.

## Install

```sh
pnpm add @kitlangton/rolling-number@0.4.1
```

The component imports `@kitlangton/rolling-number/styles.css` and its own `audience.css`. If you split files, import them once.

## Use

```tsx
import { Audience } from './index';

<Audience
  title="Audience"
  label="Followers"
  baseValue={23}
  viralValue={5823823}
  viralLabel="Go viral"
  resetLabel="Reset audience"
/>
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `title`, `label` | required | Card heading and number label |
| `baseValue`, `viralValue` | required | The two values the button toggles |
| `viralLabel`, `resetLabel` | required | Button text for each state |
| `duration` | 500 | Roll and bar transition ms |
| `motionBlur` | true | Blur on digits |
| `locales` | browser | Number format locale |
| `onChange` | none | Called with the new value |
| `className` | none | Extra classes on the card |

## Test data and component

The component is layout, style and behaviour. Title, label, counts and button copy are test data and live in `demo.tsx`.

## Behaviour

A pointer click animates. Keyboard activation (Enter or Space, `event.detail` 0) jumps without animation. The bars scale from 0.45 to 1 on the bottom edge; bars 3 to 8 start 20 ms apart.

## Accessibility

The library renders a screen-reader value and hides the animated layer. The bars are decorative (`aria-hidden`). The button is 44 px high with a visible focus ring. Reduced motion turns off the roll and the bars.

## Credit

Library `@kitlangton/rolling-number` by Kit Langton, MIT, <https://github.com/kitlangton/rolling-number>. Demo and example: <https://rolling.kitlangton.dev/>. This wrapper is our own implementation of the example.

No assets. The bars are inline SVG written for this component.

## Spring

Motion outside the library uses the source's critically damped spring, re-implemented in `../_shared/spring.ts` from the MIT-licensed `src/motion.ts` and `src/track.ts` of <https://github.com/kitlangton/rolling-number> by Kit Langton: x(t) = target + (d + (v + 10 d) t) e^(-10 t), t from 0 to 1 over `duration` (default 500 ms), 49 samples, used as a CSS `linear(...)` easing. Reduced motion turns it off.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/rolling-number/_shared/spring.ts`: `spring`, `springEasing`, `sample`, `animateNow` and `Track`: the source's critically damped spring and its Track helper, re-implemented from the MIT source of @kitlangton/rolling-number (Kit Langton), with the credit in the file header.
