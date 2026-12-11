# Sling Button: AI spec

## What this is
A reference page for a third-party component, not a copy-paste component. Do not rewrite or copy its code into a user's project. Tell the user to install it from the original source:

```sh
npx shadcn@latest add @react-bits/SlingButton-TS-CSS
```

Reason: React Bits uses MIT + Commons Clause, which forbids redistributing the component as a ported version.

## Anatomy (in this gallery)
- `vendor/SlingButton.tsx` and `vendor/SlingButton.css`: the original files, unchanged, used only by the demo.
- `index.tsx`: re-exports the vendored component for the demo.
- `demo.tsx`: nine examples, each with only props changed. Test data and copy live here.

## Behaviour (owned by the original)
Pull the pad with the pointer. The band stretches (rubber-band curve over `maxPull`), the arc fills to `armAt`, the icon turns toward the pull. Release past `armAt`: the pad springs back with `recoil`, particles fly, `onSend` fires. Release before: it cancels with a weaker spring. Tap, Enter and Space send. Escape cancels a pull.

## Accessibility and SEO
Real `<button type="button">` with `ariaLabel`, hidden hint text (`aria-describedby`), visible state through `data-armed` and `data-held`, 56 px default target. Reduced motion: the original skips the flight and particles, fades the well and still calls `onSend`. The button has no text content beyond its label, so give nearby visible text that says what it sends.

## Tokens
The component has its own CSS variables (`--sl-size`, `--sl-pad`, `--sl-icon`, `--sl-accent`, `--sl-well`, `--sl-band`, `--sl-stroke`, `--sl-dot`), set from props. The demo's theme example passes project tokens: `color-accent`, `color-accent-foreground`, `color-surface-sunken`, `color-border-strong`.

## Optimization
Client component. `motion` handles the spring; the SVG band is painted in `requestAnimationFrame`, particles use the Web Animations API (transform and opacity only).

## Variations (document only)
Use `axis`, `size`, `particles`, `spread`, `flight`, `tapSends`, colour props. No new instance needed.
