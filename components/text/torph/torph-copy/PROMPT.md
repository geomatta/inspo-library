# Prompt: copy button with a blur morph

Build `Copy` (React, TypeScript, Tailwind, `'use client'`) using the real library `torph@0.2.0` (MIT). Do not re-create the morph.

1. `pnpm add torph@0.2.0`. Import `TextMorph` from `torph/react` and `blur` from `torph/plugins/blur`.
2. A `button` (type button): inline flex, centred, min 44 x 44 px, padding 10 px 16 px, raised surface, 1 px border, panel radius, text 16 px medium, centred. Hover: sunken surface. Visible focus ring.
3. Inside: `<TextMorph plugins={PLUGINS}>{label}</TextMorph>` where `const PLUGINS = [blur()]` is a module constant.
4. Behaviour: with `autoCycle` (default true) the label toggles between `copyLabel` and `copiedLabel` every 2000 ms. A click stops the auto cycle, shows `copiedLabel`, writes `textToCopy` to the clipboard if given, and returns to `copyLabel` after `copiedMs` (2000). Under reduced motion the auto cycle does not run.
5. Props: `copyLabel`, `copiedLabel`, `intervalMs`, `autoCycle`, `textToCopy`, `copiedMs`, `onCopy`, `className`. Expose `--torph-copy-size` (default 1rem).
6. Demo (test data): "Copy", "Copied", text "pnpm add torph", in a neutral container (raised surface, border, panel radius).

Use only project tokens. No default Tailwind palette.

## Verification
- Without interaction the label blurs between Copy and Copied every 2 seconds.
- Click shows Copied, then Copy about 2 seconds later. Keyboard Enter and Space work, focus ring visible.
- The DOM has the label as readable text.
- Reduced motion: no auto cycle. 375 px: no overflow, button at least 44 px.

## Shared files

Also create these helper files, because the component imports them (do not inline copies):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
