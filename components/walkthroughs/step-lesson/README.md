# Step lesson

A step-through lesson player: a header with chips, a stage (HUD, illustration, legend, Replay and Pause), a numbered step rail, an explanation panel (step counter, badge, body, callouts, "What changed"), Back and Next buttons, a keyboard-hints row and a "You'll learn" checklist that ticks as steps are reached.

Own implementation of the lesson player of [Designed to Scale](https://designed-to-scale.vercel.app/) by @DilumSanjaya (source licence not stated). The component code is original. The demo uses the source's own scene illustrations (copied through the browser, see Assets) and its lesson text as test data, by decision of the project owner. Do not reuse those files outside this library without checking with the author.

## Component and test data

- Component (`index.tsx`): layout, style, behaviour, typed props, the `stage` render prop. It knows no lesson content.
- Test data (`demo.tsx`, `assets/scene-*.svg`): the ten steps of "How a Request Travels", HUD numbers, packet routes, scene images and their alt texts.

## Features

- Stage render prop: show any animated diagram (inline SVG, canvas, images) per step.
- Step rail: numbered buttons, labels, progress line, current step highlighted, scrolls horizontally on small screens.
- Panel: "Step n / N" counter, label badge, heading, body, optional "Key idea" and note ("Good to know", "Coming up") callouts, optional "What changed" list. All panels share one grid cell, so the panel keeps the height of the tallest step.
- Stage: Replay and Pause overlay (in flow above the stage on mobile). The stage card keeps the source ratio 832 / 619 from `tablet` up (`--step-lesson-stage-ratio`).
- "You'll learn": an item `{ text, from }` is ticked once step index `from` is reached.
- Controlled or uncontrolled, optional `#<step-id>` in the URL, optional auto-advance.
- Optional schema.org `HowTo` JSON-LD.
- All step text is in the DOM (inactive steps are visually hidden, not removed).
- Reduced motion: steps change instantly, no entrance animation.
- No dependencies beyond `react` and `cn()`.

## Usage

```tsx
import { StepLesson } from '@/components/walkthroughs/step-lesson';

<StepLesson
    title="How a request travels"
    description="Follow one page load."
    meta={['5 min', 'Beginner']}
    learn={['What DNS does', 'Why handshakes cost time']}
    steps={[
        {
            id: 'dns',
            title: 'Look up',
            label: 'DNS',
            body: <p>The browser asks DNS.</p>,
            keyIdea: 'Names become numbers.',
        },
        { id: 'connect', title: 'Connect', label: 'CONNECT', body: <p>TCP and TLS.</p> },
    ]}
    stage={(step, { playing }) => <MyDiagram step={step} playing={playing} />}
    syncHash
    jsonLd
/>;
```

The file is a client component (`'use client'`). The `stage` function must come from a client file.

## Props

| Prop                    | Type                                            | Default              | Notes                                              |
| ----------------------- | ----------------------------------------------- | -------------------- | -------------------------------------------------- |
| `steps`                 | `{ id, title, railLabel?, label, body, keyIdea?, note?, changes?, text? }[]` | required             | `id` is URL safe and stable. `text` feeds JSON-LD. `note` is `{ title, body, variant?: 'tip' \| 'next' }`. `changes` is `{ kind: 'add' \| 'mod' \| 'del', text }[]`. |
| `eyebrow`               | `string`                                        | none                 | Line above the title (breadcrumb).                 |
| `title`                 | `string`                                        | required             | Header heading and section name.                   |
| `description`           | `string`                                        | none                 | Subtitle.                                          |
| `meta`                  | `(string \| { label, icon? })[]`                | none                 | Header chips, optional icon.                       |
| `learn`                 | `(string \| { text, from? })[]`                 | none                 | "You'll learn" checklist; `from` = step index that ticks it. |
| `stage`                 | `(index, { playing }) => ReactNode`             | required             | Remounted on replay.                               |
| `stageLabel`            | `string`                                        | `"<title>: diagram"` | Accessible name of the stage group.                |
| `defaultStep`           | `number`                                        | `0`                  | Uncontrolled start index.                          |
| `step` / `onStepChange` | `number` / `(i) => void`                        | none                 | Controlled mode.                                   |
| `syncHash`              | `boolean`                                       | `false`              | Reads and writes `#<id>` with `replaceState`.      |
| `autoPlay`              | `boolean`                                       | `false`              | Auto-advance while playing.                        |
| `autoPlayInterval`      | `number`                                        | `6000`               | Milliseconds per step.                             |
| `jsonLd`                | `boolean`                                       | `false`              | Emits a `HowTo` script.                            |
| `headingLevel`          | `1 \| 2 \| 3`                                   | `2`                  | Title level. Steps use the next level.             |
| `showStepCount`         | `boolean`                                       | `true`               | Adds "N steps" chip.                               |
| `idPrefix`              | `string`                                        | `step-`              | DOM id prefix of step sections.                    |

## Keyboard

Active when the lesson or any control inside it has focus. Global keys are never captured.

| Key                | Action                                                                                |
| ------------------ | ------------------------------------------------------------------------------------- |
| Left / Right arrow | Previous / next step                                                                  |
| `R`                | Replay the stage and resume playing                                                   |
| Space              | Pause or play the stage (on the lesson itself; on a button it keeps its normal click) |
| Tab                | Moves through the rail, Pause, Replay, Back, Next                                     |

Pause and Replay also exist as buttons for touch users.

## Customising

- Component CSS variables (set on the root via `className` or `style`): `--step-lesson-duration` (default `240ms`), `--step-lesson-ease` (default `--ease-out-soft`).
- Colours, radii, shadow and type come from the project theme tokens (see `meta.ts`). The whole lesson uses the mono face (`--step-lesson-font-mono`), like the source.
- Stage proportions: `--step-lesson-stage-ratio` (default `832 / 619`). Demo scene canvas background: `--step-lesson-scene-bg` (default `#faf3e9`, measured on the source; the scene art has dark ink strokes and needs a light canvas).
- `StepLessonIcon` (Phosphor, MIT) is exported for chips and the stage HUD.
- The stage may use `playing` to set `animation-play-state`.

## Licence note

The source has no stated licence. The component is original code; the scene SVGs and lesson text in the demo are the source's, kept as test data only.

## Assets

| File | Origin | Licence |
|---|---|---|
| `assets/jetbrains-mono-latin-wght-normal.woff2` | https://designed-to-scale.vercel.app/assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2 (JetBrains Mono, latin subset) | SIL OFL 1.1 |
| `assets/scene-01.svg` | Scene 1: the `stage-svg` element of https://designed-to-scale.vercel.app/#/request-lifecycle/1, read from the page through the DevTools browser, packets removed, source styles inlined, font subset embedded | not stated |
| `assets/scene-02.svg` | Scene 2: the `stage-svg` element of https://designed-to-scale.vercel.app/#/request-lifecycle/2, read from the page through the DevTools browser, packets removed, source styles inlined, font subset embedded | not stated |
| `assets/scene-03.svg` | Scene 3: the `stage-svg` element of https://designed-to-scale.vercel.app/#/request-lifecycle/3, read from the page through the DevTools browser, packets removed, source styles inlined, font subset embedded | not stated |
| `assets/scene-04.svg` | Scene 4: the `stage-svg` element of https://designed-to-scale.vercel.app/#/request-lifecycle/4, read from the page through the DevTools browser, packets removed, source styles inlined, font subset embedded | not stated |
| `assets/scene-05.svg` | Scene 5: the `stage-svg` element of https://designed-to-scale.vercel.app/#/request-lifecycle/5, read from the page through the DevTools browser, packets removed, source styles inlined, font subset embedded | not stated |
| `assets/scene-06.svg` | Scene 6: the `stage-svg` element of https://designed-to-scale.vercel.app/#/request-lifecycle/6, read from the page through the DevTools browser, packets removed, source styles inlined, font subset embedded | not stated |
| `assets/scene-07.svg` | Scene 7: the `stage-svg` element of https://designed-to-scale.vercel.app/#/request-lifecycle/7, read from the page through the DevTools browser, packets removed, source styles inlined, font subset embedded | not stated |
| `assets/scene-08.svg` | Scene 8: the `stage-svg` element of https://designed-to-scale.vercel.app/#/request-lifecycle/8, read from the page through the DevTools browser, packets removed, source styles inlined, font subset embedded | not stated |
| `assets/scene-09.svg` | Scene 9: the `stage-svg` element of https://designed-to-scale.vercel.app/#/request-lifecycle/9, read from the page through the DevTools browser, packets removed, source styles inlined, font subset embedded | not stated |
| `assets/scene-10.svg` | Scene 10: the `stage-svg` element of https://designed-to-scale.vercel.app/#/request-lifecycle/10, read from the page through the DevTools browser, packets removed, source styles inlined, font subset embedded | not stated |

The scenes are static layers (floor grid, links, isometric blocks, labels). The moving packets are drawn by `demo.tsx` on an overlay SVG with the same `viewBox`, along the link paths, with `offset-path` (offset-distance) and opacity.

### Icons

The source's small icons are not licensed, so they are replaced by [Phosphor Icons](https://phosphoricons.com) (MIT), regular weight, paths inline in `index.tsx`: arrow-counter-clockwise, arrow-left, arrow-right, chart-bar, check, clock, download-simple, globe, hard-drives, keyboard, lightbulb, list-numbers, pause, play, plugs, sparkle, timer.
