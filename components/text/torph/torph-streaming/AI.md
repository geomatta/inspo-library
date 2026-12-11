# Torph: streaming text, AI spec

## What this is
A wrapper over `torph@0.2.0` (`TextMorph` from `torph/react`) with the `mask()` plugin from `torph/plugins/mask`. Do not rebuild the morph. Source demo: "Streaming" on https://torph.lochie.me/examples.

## Anatomy
- Root: flex column, centred, gap 12 px.
- Window (`data-part="torph-streaming-window"`, `streaming.css`): flex, items at the bottom, max width 14 rem, height 10 rem, a top-to-bottom mask gradient (transparent to opaque over 3 rem). Text 15 px, medium, line height 1.6, left aligned.
- Inside: `<TextMorph plugins={[mask()]}>` with the first N words joined, wrapped at 28 characters with `\n`.
- Pause button below (44 px, small muted text). Hidden under reduced motion.
- State: `count` (words shown, starts at 1), `paused`. Timer: 110 ms per word; at the last word hold 2400 ms, then back to 1.

## Test data vs component
Component: layout, style, timing, wrap, typed props. Test data in `demo.tsx` only: the passage and the labels.

## States
Growing, held on the full passage, paused, reduced motion (full passage, no timer).

## Accessibility
Torph keeps an accessible copy of the current text and hides the animated layer (`aria-hidden`). The text is not a live region on purpose: it changes every 110 ms and would flood a screen reader. The pause button is a real button with `aria-pressed`, 44 px, visible focus; it covers WCAG 2.2.2 (the source has none). Reduced motion: the whole passage shows at once.

## SEO and GEO
Only the words shown so far are in the DOM at any time, so a crawler may see a partial passage. If the text must be quotable, also render the full passage visually hidden or in a `noscript` block.

## Animation
Morph and fade of new words: library plugin. The top fade is a CSS mask, static. The loop is `setTimeout` per word, cleared on every change.

## Tokens
Project: `color-foreground`, `color-muted`, `color-accent`, `radius-control`, `text-xs`, `font-weight-medium`.
Own variables: `--torph-streaming-width` (14rem), `--torph-streaming-height` (10rem), `--torph-streaming-fade` (3rem), `--torph-streaming-size` (0.9375rem).

## Optimization
One small client island, one timer at a time. Only `torph` as extra dependency. `mask` is imported from its own entry. The plugin array is a module constant.

## Variations (document only)
- Real stream: replace the timer with `text` growing from a fetch stream; `Streaming` then only renders.
- Wider window: raise `--torph-streaming-width` and `maxChars` together.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
