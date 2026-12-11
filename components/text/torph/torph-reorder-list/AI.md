# Torph: reorder list, AI spec

## What this is
A wrapper over `torph@0.2.0` (`TextMorph`), `motion@12.23.12` (`Reorder`, `arc`) and `web-haptics@0.0.6`. Do not rebuild the morph or the drag. Source example: "ReorderList" on https://torph.lochie.me/examples.

## Anatomy
- Root `div[data-torph-reorder-list]` with `Reorder.Group as="ul" axis="y"` (`[data-part=list]`).
- Each `Reorder.Item` (`li[data-part=row]`): `[data-part=index]` holding a `TextMorph` with the slot number, `[data-part=label]`, `[data-part=grip]` (decorative bars).
- State: `order` (array of item ids), `pivot` (slot of the last move, drives the ripple), `dragging`, `carried` (idle mime row), `taken` (user touched it, mime stops).
- Springs: SETTLE stiffness 520 damping 34; CARRY stiffness 210 damping 26; scale spring 420/30. Ripple 25 ms per slot of distance from the pivot. Idle: every 2600 ms, lift 260 ms, carried 700 ms, others dim to 0.4, carried row bows 16 px on x and scales 1.03.
- Reorder: `onReorder` sets order and fires haptic `selection`.

## Test data vs component
Component: layout, style, drag, ripple, keyboard, typed props. Test data in `demo.tsx` only: the three track names.

## States
Idle (mime running), carried (one row lifted, others dimmed), dragging (row scaled, shadow), at rest after a touch (mime stops for good).

## Accessibility
Rows are focusable `li` elements with `aria-roledescription="sortable item"` and a label with the name and position. Arrow up and down move the focused row. Torph keeps an accessible copy of the number; the decorative grip is `aria-hidden`. Visible focus outline. Rows are 44 px high. `touch-action: none` on rows lets pointer drag win over scroll, so keep the list short or give the page room to scroll beside it. Reduced motion: the idle mime does not run; Torph skips its morph.

## SEO and GEO
Real list (`ul`/`li`) with real text. No heading here; put one above it.

## Animation
Morph: library. Drag and settle: `motion` springs on transform, opacity and shadow. Idle uses timers, cleaned up on touch and unmount.

## Tokens
Project: `color-surface-sunken`, `color-foreground`, `color-muted`, `color-accent`, `radius-panel`, `font-sans`, `font-weight-medium`, `font-weight-semibold`, `text-sm`.
Own variables: `--torph-reorder-list-max-width` (22rem), `--torph-reorder-list-row-radius`, `--torph-reorder-list-row-bg`, `--torph-reorder-list-focus`, `--torph-reorder-list-index-color`, `--torph-reorder-list-label-color`, `--torph-reorder-list-grip-color`. Shadow colours are constants in `index.tsx` (`SHADOW_UP`, `SHADOW_DOWN`).

## Optimization
One client island. Timers cleared on cleanup. Plugin-free morph.

## Variations (document only)
- Report the order: add an `onOrderChange` prop and call it from an effect on `order`.
- Horizontal list: `axis="x"` and flex row.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
