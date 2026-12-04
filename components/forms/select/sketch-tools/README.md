# Sketch tools

A white card with a dotted paper and one curved line. Under it a round button (a customizable select). Open it and five tool buttons fan out above it in an arc: Pencil, Pen, Marker, Highlighter, Chalk. Pick one and the line redraws itself, left to right, in that tool's look.

Instance of the "select with Reactive CSS" pen (card "Sketch"). Own implementation. The selected tool, the stroke look switch and the redraw are Reactive CSS rules (`@reactivecss/core` 0.10.0).

## Features

- Real native `<select name="sketch-tool">`; fan layout via `appearance: base-select` and per-option rotation.
- Tools are typed data with their own colour, width, opacity, dash and cap (the demo uses five).
- Line redraw: clip-path wipe, 700 ms.
- Round button shrinks while open and grows on hover.
- Uncontrolled select with an `onChange` callback, reduced motion, forced colors.

## Install and use

```bash
pnpm add @reactivecss/core
```

Copy the `_shared/reactive-runtime.tsx` helper (it starts the runtime once), or call `start()` from `@reactivecss/core` yourself. The component renders `<ReactiveRuntime />` and `<style>{reactiveCss}</style>` for you. The rules live in `reactive.ts` as a string, not in a `.css` file, because a bundler's CSS pipeline can drop `:on()` and `:changed()` selectors. Do not minify that string.

```tsx
import { SketchTools, type SketchTool } from '@/components/forms/select/sketch-tools';

const tools: SketchTool[] = [
    { value: 'pen', label: 'Pen', color: 'oklch(34% 0.15 262)', width: 3.4 },
    { value: 'chalk', label: 'Chalk', color: 'oklch(58% 0.03 250)', width: 7, dash: '0.5 8' },
];

<SketchTools
    tools={tools}
    title="Sketch"
    subtitle="Pick a tool and the line draws itself again."
    defaultValue="pen"
    onChange={(tool) => console.log(tool)}
/>;
```

## Component and test data

| Part | What it is |
|---|---|
| Component | Dotted paper, the stroke, the round select, the fan layout (angle from the number of tools), the redraw wipe, hydration guard. |
| Test data (only in `demo.tsx`) | The five tools with their names, colours, widths, opacity, dash and cap, plus title, subtitle and start tool. |

A tool's look is data. The component turns each tool into one plain CSS rule scoped to the instance, so any number of tools works.

## Props

| Prop | Type | Required |
|---|---|---|
| `tools` | `{ value, label, color, width, opacity?, dash?, cap? }[]` (`value`: letters, digits, `-`, `_`) | yes |
| `title` / `subtitle` | `string` | yes |
| `defaultValue` | `string`, must match a tool value | yes |
| `toolLabel` | `string` (accessible name of the select, default `Tool`) | no |
| `onChange` | `(tool) => void` | no |
| `name` | `string` (default `sketch-tool`) | no |
| `className` | `string` | no |

The select is uncontrolled. There is no `value` prop.

## Customising

Set any `--sketch-tools-*` variable on the component or an ancestor.

| Token | Default |
|---|---|
| `--sketch-tools-font` | `system-ui, -apple-system, 'Segoe UI', sans-serif` |
| `--sketch-tools-ink` / `-muted-opacity` | `oklch(0.24 0.01 260)` / `0.7` |
| `--sketch-tools-card-bg` / `-card-radius` | `oklch(1 0 0)` / `18px` |
| `--sketch-tools-card-shadow` | `0 1px 2px oklch(0 0 0 / 0.05), 0 14px 34px oklch(0.3 0.02 260 / 0.09)` |
| `--sketch-tools-paper-bg` / `-paper-dot` / `-paper-radius` | `oklch(0.985 0.004 90)` / `oklch(0.24 0.01 260 / 0.16)` / `14px` |
| `--sketch-tools-button-bg` / `-button-line` / `-option-line` | `oklch(1 0 0)` / `oklch(0.24 0.01 260 / 0.12)` / `oklch(0.24 0.01 260 / 0.1)` |
| `--sketch-tools-active-bg` / `-active-ink` | `oklch(0.24 0.01 260)` / `oklch(0.98 0 0)` |
| `--sketch-tools-accent` | `oklch(0.55 0.17 255)` (focus ring) |
| `--sketch-tools-fan-radius` | `118px` |
| `--sketch-tools-fan-duration` / `-fan-ease` | `460ms` / `cubic-bezier(0.3, 1.45, 0.5, 1)` |

## Browser support

The fan needs `appearance: base-select` (Chromium: Chrome, Edge 135+). Other browsers show a normal native select with the tool names; the line still redraws in the chosen look.

## Assets

| File | Origin | Licence |
|---|---|---|
| `assets/stroke-line.svg` | Drawn in the source HTML (inline svg), https://codepen.io/Maseone/pen/01a22332-7bc9-7302-aea6-b860cb87e6f9 | not stated |
| `assets/nib-wave.svg` | Drawn in the source HTML (inline svg), same pen | not stated |

Both drawings are also inlined in `index.tsx` because their stroke is styled per tool through CSS; the files in `assets/` hold the same paths. No fonts.

## Credit

Design and idea: the pen "select with Reactive CSS" (https://codepen.io/Maseone/pen/01a22332-7bc9-7302-aea6-b860cb87e6f9), author credit on the page: @troshkin_pavel. This is an own implementation; values were measured from the original.
