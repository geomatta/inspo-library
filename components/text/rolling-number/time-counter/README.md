# Time counter

A big live counter of the time you spent on the page, in milliseconds, with digits that roll. Built from the hero example ("Time on this page") of the Rolling Number demo. Rolling Number is by Kit Langton (MIT): <https://github.com/kitlangton/rolling-number>. Demo and source: <https://rolling.kitlangton.dev/>.

## Install and use

1. Install the library (MIT):
   ```sh
   pnpm add @kitlangton/rolling-number@0.4.1
   ```
2. Copy the folder files you need. `index.tsx` imports `@kitlangton/rolling-number/styles.css`: keep that import (once per app is enough).

```tsx
import { TimeCounter } from './time-counter';

<TimeCounter label="Time on this page:" />
```

`index.tsx` is the component (clock, unit format, layout, reduced motion). The rolling is done by the library. `demo.tsx` holds only test data (the label text and the neutral container).

## Props

| Prop | Default | Meaning |
|---|---|---|
| `label` | required | Text for screen readers before the value |
| `tickMs` | 33 | Clock refresh in ms |
| `duration` | 500 | Roll duration in ms |
| `motionBlur` | true | Soft vertical blur while digits roll |
| `direction` | auto | `auto`, `up` or `down` |
| `locales` | browser | Intl locale |
| `className` | none | Extra classes on the wrapper |

CSS variables on the wrapper: `--time-counter-size` (default `clamp(3rem, 12.4vw, 9rem)`), `--time-counter-unit` (default `var(--color-muted)`).

## Notes

- Not copied exactly: the source also has an "Options" panel (locale, font, size, blur). Not built, by design. Its minimum size is 3rem here (source 3.5rem) so a phone fits the digits.
- Accessibility: `role="timer"` with `aria-live="off"` (no announcements every 33 ms). The library renders a semantic text value plus an `aria-hidden` animated layer.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
