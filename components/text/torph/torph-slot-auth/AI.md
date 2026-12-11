# Torph: sign-in code (slot), AI spec

## What this is
A wrapper over `torph@0.2.0` (`TextMorph` from `torph/react` with `slot()` from `torph/plugins/slot`). Do not rebuild the morph. Source demo: "Sign-in code" on https://torph.lochie.me/examples.

## Anatomy
- `div[data-torph=slot-auth]` is the size container (`container-type: inline-size`, max 30 rem). Inside it `article[data-part=card]`.
- `[data-part=head]`: `h2` title and an SVG ring (`role="img"`, `aria-label`). The second circle drains: `stroke-dashoffset = 94.25 * through`.
- `[data-part=cells]`: one `[data-part=cell]` per digit. Each cell is its own `TextMorph` with `plugins={[slot()]}` and `duration`.
- Cell stagger: each `Cell` holds its shown digit in state and sets it `index * stagger` ms after the code changes.
- Cycle: a 160 ms interval computes `round = floor(elapsed / codeDuration)` and `through`. The ring has a 160 ms linear transition.
- Gap: the cell at index `groupAfter` gets `data-gap` (left margin 28 units).
- Sizes: `--torph-slot-auth-u = 100cqw / 880`. Card 880, padding 56/56/52, gap 40, radius 48, cell height 170, cell gap 16, digit 104 (mono, 600), title 42, ring 56.

## Test data vs component
Component: layout, style, cycle, stagger, typed props. Test data in `demo.tsx` only: the three codes, title, ring label.

## States
Rest, turning (cells turn left to right), ring draining. Reduced motion: first code held, ring full.

## Accessibility
Torph keeps a text copy of each value and marks its animated layer aria-hidden, so a screen reader reads the code digit by digit as plain text. The ring is `role="img"` with a label. Nothing is focusable. The code changes on its own: for a real sign-in screen, do not auto-cycle and use `autoPlay={false}`. WCAG 2.2.2: the cycle is a demo, expose a pause in real use. Reduced motion: `usePrefersReducedMotion` stops the cycle, the library also reads the media query.

## SEO and GEO
Digits are real text. Heading is an `h2`, change the level to fit the page.

## Animation
The library owns the morph. The ring uses `stroke-dashoffset` with a short linear transition. Durations are props.

## Tokens
Project: `color-surface`, `color-surface-raised`, `color-surface-sunken`, `color-border`, `color-foreground`, `color-muted`, `color-accent`, `font-mono`, `radius-panel`.
Own variables: `--torph-slot-auth-card` (default `var(--color-surface-raised)`), `--torph-slot-auth-cell` (default `var(--color-surface-sunken)`), `--torph-slot-auth-accent` (default `var(--color-accent)`).

## Optimization
One client island, state updates every 160 ms. Only `torph` as extra dependency.

## Variations (document only)
- `slot({ direction: 'down' })` for the other roll direction.
- Real OTP: swap the cycle for a controlled `codes` of one entry.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
