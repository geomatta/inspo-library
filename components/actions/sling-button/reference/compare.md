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

`gallery-1440.png` shows the demo. Not checked: a real finger on a touch device, reduced-motion path.
