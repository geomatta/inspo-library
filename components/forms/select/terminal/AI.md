# Terminal select: AI spec

## Anatomy

`article[data-terminal]` > `header[data-part=chrome]` (3 `i` dots + title `span`) > `div[data-part=screen]` (relative, min-height 214, padding `14px 16px 18px`):
1. `p[data-part=cmd][data-anchor]`: `span.ps` prompt, command text, `select[data-part=env]` (anchor-name from `--terminal-anchor`).
2. `p[data-part=hint]` (absolute, aria-hidden): label span + arrow `svg`.
3. `ol[data-part=log][aria-live=polite]`: `li[data-line=1|2|3]`.
4. `p[data-part=cmd][data-next]`: prompt + `i[data-part=caret]`.

Select children: `button > selectedcontent` (after hydration only), `optgroup[label]` > `legend` (header + `kbd` keys) + `option`s with `span[data-part=txt]` (label + `span[data-part=desc]`). A `span[data-part=sep]` (" - ") is used only by the fallback.

## Measured values

- Card: no padding, `overflow: clip`, radius 12, background `oklch(0.175 0.012 160)`, colour (green) `oklch(86% 0.14 150)`, font `400 13.5px/1.7` monospace, shadow `0 18px 40px oklch(.15 .03 160/.3)`.
- Chrome: flex, gap 7, padding `10px 12px`, background `oklch(.24 .012 160)`, colour `oklch(.68 .02 160)`, 12px. Dots 11px circles: `oklch(.62 .16 25)`, `oklch(.8 .14 85)`, `oklch(.7 .15 145)`. Title centred (`margin-inline: auto; padding-inline-end: 40px`).
- Prompt colour `oklch(.76 .1 210)`. Log: margin `6px 0`, li prefix `→ ` (opacity .6), last `✓ ` (opacity 1); `b` colour `oklch(.92 .05 150)`, weight 400, dotted underline offset 3; `.n` opacity .6. Caret: 0.6em x 1.1em block, `vertical-align: -0.2em`, blink 1 s `steps(1)`.
- Select (closed): inline-flex, gap 4, padding `0 2px`, no border except `1px dashed currentcolor` bottom, background none, colour `oklch(.9 .14 92)` (red `oklch(.76 .17 28)` when the chosen option is `danger`). Focus: `1px solid currentcolor`, offset 3 (not while open). Caret `▾` 11px. `selectedcontent`: inline-block, width `calc(n * 1ch + 2px)` (n = label length, 7 or 10 in the demo), overflow hidden, nowrap; desc hidden.
- Picker: anchored to the first prompt line (`position-anchor`, `position-area: block-end`, no fallbacks), width = anchor width, margin `8px 0 0`, padding `0 0 6px`, border `1px solid oklch(.86 .14 150/.55)`, radius 4, background `oklch(.13 .012 160)`, font `400 13.5px/1.5`, shadow `0 16px 34px oklch(.03 .02 160/.6), 0 0 0 4px oklch(.175 .012 160), 0 0 22px oklch(.86 .14 150/.12)`.
- Legend: flex space-between, gap 2ch, padding `5px 12px`, margin-bottom 4, bottom border `1px dashed oklch(.86 .14 150/.35)`, colour `oklch(.76 .1 210)`, `kbd` opacity .6.
- Option: grid `11ch 1fr`, column-gap 2ch, padding `2px 12px 2px 26px`; `::before` `❯` at inline-start 10, opacity 0. Checked colour `oklch(.9 .14 92)`; danger option `oklch(.76 .17 28)`. Hover/focus: background green, colour `oklch(.16 .02 160)`, marker visible, desc opacity .7 (danger: background `oklch(.72 .17 28)`, colour `oklch(.16 .02 30)`). Desc opacity .5, ellipsis. `txt` is `display: contents`.
- Hint: absolute `inset: auto 22px 18px auto`; font `400 clamp(21px, 3.2vmin, 26px)/1 'Gochi Hand'`; colour `oklch(80% .06 150)`; label rotated -3deg; svg 145px high, `inset: auto -6px calc(100% - 2px) auto` (`-16px` end under 560 px width), stroke 2.2, round caps, non-scaling stroke, bob 2.4 s ease-in-out infinite (translateY to -4px at 50%).

## Component and test data

- Component: chrome bar, screen, anchored picker, typing reveal, deploy replay, hint, danger tone, reactive rules (`index.tsx`, `terminal.css`, `reactive.ts`).
- Test data (only in `demo.tsx`): "deploy — zsh", "~/shop $", "deploy --to", the three environments (preview, staging, production) with details and hosts, "142 files", hint, label, list title and keys, log words.
- Required props: `title`, `prompt`, `command`, `environments`, `files`, `hint`, `label`, `listTitle`, `listKeys`, `log`. Optional: `name`, `defaultValue`, `onValueChange`, `stepMs`.

```ts
type TerminalEnvironment = { value: string; label: string; detail: string; host: string; danger?: boolean };
type Log = { building: string; uploading: string; live: string };
```

## Reactive CSS (`@reactivecss/core` 0.10.0)

Rules live in `reactive.ts` (`createReactiveCss`, built from the props) and render as `<style>` next to `<ReactiveRuntime />`.

| Feature | Rule |
|---|---|
| State on the window | `--env: state("preview")`, `--step: state(3)`, `--tried: state(false)` |
| Select to state | `select { bind: --env; }` |
| Event | `select:on(change) { --tried: set(true); --step: set(1); }` |
| Deploy steps | `:when(--step == 1):on(after(700ms)) { --step: set(2) }`, same for 2 to 3 |
| Attributes | `--attr-data-step: var(--step)`, `--attr-data-tried: when(--tried, "yes", "no")`, `--attr-data-tone` from `when(--env == "production", "danger", "normal")` |
| Typing | `:changed(--env) selectedcontent { animation: terminal-type var(--tm-type-duration) steps(var(--tm-chars)) }` |
| Label length | per environment: `:when(--env == "x") { --tm-chars: n }` |
| Host and URL | per environment: `:when(--env == "x") [data-slot=host] { text: "..." }`, same for `url` |

Stays plain CSS: all look, log line visibility by `[data-step]`, hint fade by `[data-tried='yes']`, picker, print animation, dimming (`:has(select:open)`), reduced motion (`selectedcontent { animation: none !important }`), forced colours.
Stays React: the hydration gate for `button > selectedcontent`, the `onValueChange` callback, and the server text of the default environment (the runtime overwrites it).

Behaviour: a change hides the hint, types the new word (480 ms, `steps(n)`), and replays the log: step 1 only line 1 with dots, step 2 after `stepMs`, step 3 after `2 * stepMs`. A change during a replay sets `--step` to 1 again; if it already is 1 the running timer is not restarted.
Open: picker opacity 0 to 1 in 120 ms; legend and options print with delay `70ms * (-1 + sibling-index())`; log and next prompt dim to .25 while open. URL is `https://` + host.

## Accessibility

Native select with `aria-label` (default "Environment"). Log is `aria-live="polite"` so the deploy lines are announced. Hint and arrow are `aria-hidden`. Focus ring on the select word. Text contrast green on near-black above 7:1; danger red above 4.5:1. Forced colours: select uses `LinkText`, hover row `Highlight`. Reduced motion: no typing, dots, caret blink, print, arrow bob, fades.

## Mobile and touch

Width fills the parent; the picker takes the prompt line width. The select word is small by design (inline in a sentence); the picker rows are 22 px high in the source. For touch, add `padding-block` to `option` and a larger hit area on the select (documented variation); do not change the look at desktop. Hint arrow shifts 10 px under 560 px.

## SEO, GEO and optimization

Real text in the DOM (title, prompt, log). Decorative dots are empty `i`. No images. Layout is stable (screen min-height 214, log lines toggled with display, step changes only after interaction). Small client island, no dependency, no per-frame JS: the runtime is one small script, everything else is CSS. Anchor name unique per instance via `useId`.

## Edge cases

No controlled `value` prop: the state is owned by CSS. Hidden log lines use `display: none` so they are not announced early. Label length drives the typing width, so use a monospace font. Without base-select the typing effect has no `selectedcontent` and is skipped. `<legend>` inside `<optgroup>` is part of the customizable select; browsers without it ignore it (the `optgroup label` shows instead).

## Do not change

Hydration gate for `button > selectedcontent`; the rules in `reactive.ts` (state names, `bind:`, `:on(after())`, `--attr-*`); `@supports (appearance: base-select)` wrapper; `select:open::picker(select)` form; data-attribute styling; anchor name via `--terminal-anchor`.

## Dependencies

`@reactivecss/core@0.10.0` (MIT). Install with `pnpm add @reactivecss/core`; helper `_shared/reactive-runtime.tsx`.

## Tokens

All `--terminal-*` variables in `meta.ts` and the README.

## Extra-functionality variations (document only)

- Real deploy: make `onValueChange` start a request and drive the steps from its progress (replace the `after()` rules).
- Command history: arrow-up in the window re-runs the last choice.
- Free-text command: replace the select with a combobox that accepts typed names.
