# Revenue card

A card with a currency amount that rolls when it changes and flashes when it goes up. Built from the "Revenue" example of the Rolling Number demo. Rolling Number is by Kit Langton (MIT): <https://github.com/kitlangton/rolling-number>. Demo and source: <https://rolling.kitlangton.dev/>.

## Install and use

1. Install the library (MIT):
   ```sh
   pnpm add @kitlangton/rolling-number@0.4.1
   ```
2. Copy the folder files you need. `index.tsx` imports `@kitlangton/rolling-number/styles.css`: keep that import (once per app is enough).

```tsx
<Revenue heading="Revenue" value={8240} currency="USD" animated={pointer} />
```

`index.tsx` is layout, style and behaviour. `demo.tsx` holds the test data (amount 8240, step $125, labels) and an "Add a $125 sale" button.

## Props

| Prop | Default | Meaning |
|---|---|---|
| `value` | required | Amount in whole units |
| `heading` | required | Card heading |
| `currency` | USD | ISO 4217 code |
| `locales` | browser | Intl locale |
| `animated` | true | Roll with motion. False for keyboard or bulk changes |
| `flash` | true | Colour flash on increase |
| `duration` | 500 | Roll duration in ms |
| `motionBlur` | true | Vertical blur while rolling |

CSS variables: `--revenue-ink` (default `var(--color-foreground)`), `--revenue-flash` (default `var(--color-accent)`), `--revenue-width` (default 20rem).

## Notes

- In the source the flash starts white and fades to the resting grey, on a dark page. Here it starts at the accent token so it shows on the light and dark themes.
- In the source the card is part of the Shop card. It is its own instance here; the `shop-price` instance shows the combined layout.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
