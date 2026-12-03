# Terminal select

A shell window where the environment word in `deploy --to preview` is a real `<select>`, restyled with the customizable select (`appearance: base-select`). The open list looks like a CLI prompt: a header line, then the choices "printed" one by one. Changing the value types the new word in and replays the deploy log.

## Component and test data

| Part | Where |
|---|---|
| Component: window chrome, anchored picker, typing reveal, deploy replay, hint arrow, danger tone | `index.tsx`, `terminal.css`, `reactive.ts` |
| Test data: "deploy — zsh", "~/shop $", environment names, hosts, "142 files", hint and log words | `demo.tsx` only |

`index.tsx` holds no demo text. Every word is a prop.

## Features

- Real `<select>` with real `<option>`s.
- Reactive CSS: the select is bound to `--env`. A change sets `--step` and `--tried`, `:on(after())` moves the deploy steps, `:changed(--env)` plays the typing reveal, `text:` rules print the host and URL. No React state or timers.
- Deploy replay: three lines appear in turn (`stepMs`, default 700 ms), the prompt caret returns at the end.
- The risky option is red. Picker anchored to the prompt line, lines printed 70 ms apart.
- Handwritten hint that fades after the first change. Reduced motion, forced colours supported.

## Install and use

```bash
pnpm add @reactivecss/core
```

1. Copy `components/forms/select/_shared/reactive-runtime.tsx` (or inline it). It calls `start()` from `@reactivecss/core` once.
2. The component renders `<ReactiveRuntime />` and `<style>{createReactiveCss(...)}</style>` inside its root. Keep the rules in a string, not a `.css` file. Do not minify them.
3. Pass data as props.

```tsx
import { Terminal, type TerminalEnvironment } from '@/components/forms/select/terminal';

const environments: TerminalEnvironment[] = [
    { value: 'qa', label: 'qa', detail: 'for testers', host: 'qa.example.test' },
    { value: 'live', label: 'live', detail: 'careful', host: 'example.test', danger: true },
];

<Terminal
    name="environment"
    title="release - zsh"
    prompt="~/app $"
    command="release --to"
    environments={environments}
    files="12 files"
    hint="pick a target"
    label="Environment"
    listTitle="? release to"
    listKeys="up down enter"
    log={{ building: 'building', uploading: 'uploading to', live: 'live at' }}
/>
```

## Props

| Prop | Type | Notes |
|---|---|---|
| `title`, `prompt`, `command` | `string` | window title, prompt text, command before the select |
| `environments` | `{ value, label, detail, host, danger? }[]` | choices; `host` fills the log lines; labels should be short (typing width uses their length) |
| `files` | `string` | text after "building" |
| `log` | `{ building, uploading, live }` | words of the three log lines |
| `hint` | `string` | handwritten label |
| `label` | `string` | accessible name of the select |
| `listTitle`, `listKeys` | `string` | header line inside the open list |
| `stepMs` | `number` | ms per deploy step, default 700 |
| `name`, `defaultValue`, `onValueChange` | | form name; first selected value; callback with the environment |

One window per page: the rules declare state names once.

## Customising

CSS variables on the card or a parent (defaults are the measured source values): `--terminal-bg` `oklch(0.175 0.012 160)`, `--terminal-fg` `oklch(86% 0.14 150)`, `--terminal-chrome-bg` `oklch(0.24 0.012 160)`, `--terminal-chrome-fg` `oklch(0.68 0.02 160)`, `--terminal-dot-close` `oklch(0.62 0.16 25)`, `--terminal-dot-min` `oklch(0.8 0.14 85)`, `--terminal-dot-max` `oklch(0.7 0.15 145)`, `--terminal-prompt` `oklch(0.76 0.1 210)`, `--terminal-accent` `oklch(0.9 0.14 92)`, `--terminal-danger` `oklch(0.76 0.17 28)`, `--terminal-danger-hover` `oklch(0.72 0.17 28)`, `--terminal-danger-hover-fg` `oklch(0.16 0.02 30)`, `--terminal-hover-fg` `oklch(0.16 0.02 160)`, `--terminal-panel` `oklch(0.13 0.012 160)`, `--terminal-panel-border` `oklch(0.86 0.14 150 / 0.55)`, `--terminal-link` `oklch(0.92 0.05 150)`, `--terminal-hint` `oklch(80% 0.06 150)`, `--terminal-radius` `12px`, `--terminal-font` monospace stack, `--terminal-hint-font` `'Gochi Hand'`, `--terminal-type-duration` `480ms`, `--terminal-fade-duration` `500ms`.

## Browser support

`appearance: base-select`, anchor positioning and `sibling-index()` are Chromium (135+ / 138+). Other browsers show the same window with a plain native select (dashed underline, same colours); the log still replays.

## Assets

| File | Origin | Licence |
|---|---|---|
| `assets/hint-arrow.svg` | drawn in the source pen (inline SVG), https://codepen.io/Maseone/pen/01a22332-7bc9-7302-aea6-b860cb87e6f9 | not stated |
| `../_assets/fonts/gochi-hand.woff2` (via `fonts.css`) | Google Fonts, https://fonts.google.com/specimen/Gochi+Hand | SIL OFL 1.1 |

The terminal text uses the system monospace stack (no font file).

## Credit

Design from the pen "<select> with Reactive CSS": https://codepen.io/Maseone/pen/01a22332-7bc9-7302-aea6-b860cb87e6f9 . Author credit on the page: @troshkin_pavel. Own implementation in React and CSS.
