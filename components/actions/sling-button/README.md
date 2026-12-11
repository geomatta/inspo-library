# Sling Button

A send button you pull back like a slingshot and release to fire. By [React Bits](https://reactbits.dev) (David Haz). Source: <https://reactbits.dev/micro/sling-button?strokeWidth=5&launchSpeed=3000>.

**This gallery does not give you the code.** The component is licensed MIT + Commons Clause, which forbids redistributing it as a ported version. Install it from the original source. The gallery demo only shows how it looks and behaves, using the original files unchanged.

## Install

```sh
npx shadcn@latest add @react-bits/SlingButton-TS-CSS
```

Other variants (JS or Tailwind) are on the source page. It needs `motion` and `@hugeicons/react` with `@hugeicons/core-free-icons`; the command installs them.

## Use

```tsx
import SlingButton from '@/components/SlingButton';

<SlingButton onSend={() => send()} strokeWidth={5} launchSpeed={3000} />
```

Pull the pad away until the ring fills, then release. A plain tap and the Enter key also send.

## Props (from the source)

| Prop | Default | Meaning |
|---|---|---|
| `onSend` | none | Called on a loaded release, on a tap when `tapSends` is on, and on Enter or Space |
| `children` | arrow icon | Pad content |
| `padColor`, `iconColor`, `accentColor`, `wellColor`, `bandColor` | `#f5f5f5`, `#18181b`, `#f5f5f5`, `#27272a`, `#52525b` | Colours |
| `size` | 56 | Pad diameter in px |
| `strokeWidth` | 3 | Arc and band thickness in px |
| `armAt` | 48 | Pull distance that loads the send |
| `maxPull` | 160 | How far the band stretches |
| `launchSpeed` | 2600 | Speed added on release, px per second |
| `recoil` | 0.2 | Bounce of the return spring |
| `flight` | 120 | Lead particle distance in px |
| `particles` | 14 | Particles per launch |
| `spread` | 60 | Burst cone in degrees |
| `axis` | `any` | `any`, `horizontal` or `vertical` |
| `tapSends` | true | Whether a tap sends |
| `disabled` | false | Dim and ignore input |
| `ariaLabel` | `Send` | Accessible name |

## Examples in the gallery demo

Default, source-link settings (stroke 5, speed 3000), horizontal, vertical, large, drag only, no particles, theme colours, disabled. Each is the original component with props only.

## Assets and licence

No assets. Original files in `vendor/` (see `vendor/LICENSE-NOTICE.md`). Licence: MIT + Commons Clause, <https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md>. Dependencies: `motion` (MIT), `@hugeicons/react` and `@hugeicons/core-free-icons` (check each package licence).
