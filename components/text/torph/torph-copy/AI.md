# Torph: copy button, AI spec

## What this is
A wrapper over `torph@0.2.0` (`TextMorph` from `torph/react`) with the `blur()` plugin from `torph/plugins/blur`. Do not rebuild the morph. Source demo: "ExampleCopy" on https://torph.lochie.me/examples.

## Anatomy
- One `button`: raised surface, border, panel radius, padding 10 px 16 px, 16 px medium text, min height and width 44 px.
- Inside: `<TextMorph plugins={[blur()]}>` with the current label. The plugin array is a module constant, so it is stable across renders.
- State: `copied` (which label), `taken` (a click happened, so auto cycling stops).
- Auto cycle: every 2000 ms toggles `copied`. A click sets `copied`, copies `textToCopy` if given, and resets after `copiedMs`.

## Test data vs component
Component: layout, style, behaviour, typed props. Test data in `demo.tsx` only: "Copy", "Copied" and the copied text.

## States
"Copy", "Copied", hover (sunken surface), focus-visible (accent outline).

## Accessibility
Torph keeps an accessible copy of the text and hides the animated layer (`aria-hidden`), so the button name is always the current label. Real `button`, keyboard Enter and Space, visible focus, 44 px minimum. The label change is not announced as a live region; add one if the copy result must be spoken. Reduced motion: the auto cycle does not run (label stays "Copy"); a click still changes the label and the library handles the morph. The hook reading `prefers-reduced-motion` lives in `index.tsx`.

## SEO and GEO
The label is plain text in the DOM. Nothing indexable beyond that.

## Animation
Morph and blur: library plugin. Surface hover: `transition-colors`, none under reduced motion.

## Tokens
Project: `color-surface-raised`, `color-surface-sunken`, `color-border`, `color-foreground`, `color-accent`, `radius-panel`, `font-weight-medium`.
Own variable: `--torph-copy-size` (default 1rem, source 16 px).

## Optimization
One small client island. Only `torph` as extra dependency. `blur` is imported from its own entry, so other plugins are not bundled.

## Variations (document only)
- Icon next to the label: add it inside the button, outside `TextMorph`.
- Other plugins: swap `blur()` for any `torph/plugins/*` plugin.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
