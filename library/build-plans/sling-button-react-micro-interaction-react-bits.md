# Build plan: Sling Button

- Status: built (demo and install page), 2026-12-10
- Source: https://reactbits.dev/micro/sling-button?strokeWidth=5&launchSpeed=3000
- Entry: library/entries/sling-button-react-micro-interaction-react-bits.md
- Planned path: `components/actions/sling-button/`
- Plan written: 2026-12-09, after reading the source page.

## What it is

Send button. A round pad sits in a seat, held by an elastic band. Drag the pad away: a power arc fills, and at `armAt` px the send is loaded. Release: the pad snaps through its seat, a burst of particles flies out, `onSend` fires. Enter or Space also send. A plain tap sends when `tapSends` is on.

## Source facts

- Page shows one variant, with 21 props. Defaults: size 56, strokeWidth 3, armAt 48, maxPull 160, launchSpeed 2600, recoil 0.2, flight 120, particles 14, spread 60, axis `any`, tapSends true. The link sets strokeWidth 5 and launchSpeed 3000.
- Colour props: padColor, iconColor, accentColor, wellColor, bandColor.
- Source dependencies: `motion`, `@hugeicons/react`, `@hugeicons/core-free-icons`. All three are outside the allowed set.
- Licence: GitHub reports "Other" for the React Bits repo (custom `LICENSE.md`). Read it before the build and record it in the README.

## Instances

One. Axis variants (`horizontal`, `vertical`) are props, not new instances.

## Approach

- Own implementation, React + TypeScript + Tailwind. Do not add `motion` or the icon library; ask George first if the spring cannot be done without `motion`.
- Pointer events with pointer capture; `touch-action: none` on the pad. Pull maps to band stretch and arc fill. Snap-back with a CSS `linear()` spring or a short rAF loop only during the release.
- Particles: transform and opacity only, count and spread from props.
- Icon: inline SVG arrow (own drawing, no licence issue).
- A real `<button>` with `ariaLabel`; Enter, Space and tap send; focus ring visible; 56 px pad meets the 44 px target.
- Reduced motion: no flight or particles, a short fade, `onSend` still fires.
- Props typed; demo text and colours live in `demo.tsx` only.

## Tokens (draft)

`--sling-button-pad`, `-icon`, `-accent`, `-well`, `-band`, `-size`, `-stroke-width`, `-arm-at`, `-max-pull`, `-launch-speed`. Colours default to project surface tokens.

## Verify at build

Screenshot and measure the source with `evaluate_script`: pad and seat size, arc width, band thinning, snap distance, particle reach. Up to 3 compare rounds; save `reference/compare.md`.

## Decisions (George, 2026-12-10)

- Plan approved. Category `actions` approved.
- `motion` is allowed for the snap-back spring. Add it pinned, list it in `meta.ts` `dependencies`. Keep the icon as an inline SVG (no Hugeicons).
- Look and behaviour must match the source exactly: verify against the source in the browser (see Verify at build).

## Blocked: licence (found 2026-12-10)

The React Bits licence is MIT + Commons Clause. It lets you use the components in an application, website or product. It forbids selling, sublicensing or redistributing "the components themselves, whether alone, in a bundle, or as a ported version". This gallery publishes copy-paste components, so an own rebuild of Sling Button is likely a "ported version" shared in a bundle. Build paused until George decides (rebuild anyway, keep it as an entry only, or ask the author).
