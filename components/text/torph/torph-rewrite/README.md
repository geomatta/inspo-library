# Torph: rewrite

A chat bubble ("Running late, be there soon.") that is rewritten in three tones every 2.4 seconds, with a small sparkle and the tone name under it. Built from the "ExampleRewrite" example on <https://torph.lochie.me/examples>. The tone label uses the `mask` plugin (`torph/plugins/mask`).

The morph is done by the real library `torph` by Lochie Axon (MIT), <https://github.com/lochie/torph>. This folder only wraps it.

## Install

```sh
pnpm add torph@0.2.0
```

## Use

```tsx
<Rewrite
  messages={[
    { tone: 'Direct', body: 'Running late, be there soon.' },
    { tone: 'Friendly', body: "Running a bit behind, I'll be there soon." },
  ]}
/>
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `messages` | none | Rewrites, `{ tone, body }`, in order |
| `interval` | 2400 | Milliseconds between rewrites |
| `className` | none | Extra classes |

## Test data vs component

The component is the bubble, layout, cycle and plugin. The three tones and messages live in `demo.tsx`.

## Notes

The source uses a site-only `SpeechBubble` component. Its code is not public, so the bubble here is my own: a rounded box with a small tail. The message inside uses the default morph, which is a best guess at the source. Own variables: `--torph-rewrite-bubble` (default `--color-surface-sunken`), `--torph-rewrite-icon` (default `--color-accent`). Reduced motion stops the cycle on the first rewrite. No assets; the sparkle is an inline SVG drawn by the source author, 11 px, licence not stated, so replace it if you reuse this outside the library.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
