# Sling Button: verification

Round 1, 2026-12-10. Chrome DevTools, dev server on localhost. Source: <https://reactbits.dev/micro/sling-button?strokeWidth=5&launchSpeed=3000>.

The gallery runs the original React Bits files (`vendor/SlingButton.tsx`, `vendor/SlingButton.css`, from `npx shadcn@latest add @react-bits/SlingButton-TS-CSS`), unchanged. Look and behaviour are the source's own by construction. The checks below confirm they work inside this site.

| Check | Result |
|---|---|
| Pads rendered | 9 (one per example) |
| Default pad size | 56 px, matches the source default |
| Synthetic pull of 120 px | pad moved 49.7 px (rubber-band), `data-armed` set |
| Release past the ring | `onSend` fired, counter 0 to 1 |
| Disabled example | `aria-disabled="true"` |
| Console errors and warnings | none |
| `pnpm typecheck`, ESLint | pass (`vendor/` is ignored by ESLint and Prettier, original files kept unchanged) |

`gallery-1440.png` shows the demo.

Round 2, 2026-12-11. Chrome DevTools, 390x844 touch viewport with `prefers-reduced-motion: reduce` emulated, pointer events with `pointerType: touch`:

| Check | Result |
|---|---|
| Touch pull of 120 px, release past the ring | sent, counter 0 to 1 |
| Tap on the default example | sends (counter 0 to 1) |
| Tap on "Drag only" | does not send |
| Enter and Space on "Drag only" (real key presses) | sends |
| Tap on the disabled example | ignored |
| Pad size, `touch-action` | 56 px (above 44 px), `none` |
| Horizontal page overflow at 390 px | none |
| Pad transition durations under reduced motion | 0 s |

Not checked: a real finger on a physical device (synthetic touch pointer events only), haptics.
