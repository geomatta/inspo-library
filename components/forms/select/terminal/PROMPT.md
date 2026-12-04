# Prompt: build the "terminal" select

Build a React + TypeScript + CSS component `Terminal`: a dark shell window whose command contains a real `<select>` (`deploy --to <env>`), styled with the customizable select (`appearance: base-select`). No libraries.

## Goal

A terminal card: chrome bar with three dots and the title "deploy — zsh"; prompt line `~/shop $ deploy --to preview ▾`; a log; a final prompt with a blinking caret; a handwritten hint "change where it goes" with an arrow. The picker is a CLI-style menu. Picking an environment types the new word in and replays the deploy.

## Look

- Card: no padding, `overflow: clip`, radius 12, background `oklch(0.175 0.012 160)`, colour (green) `oklch(86% 0.14 150)`, font `400 13.5px/1.7 ui-monospace, 'SF Mono', Menlo, monospace`, shadow `0 18px 40px oklch(.15 .03 160/.3)`. Reference width 444 px.
- Chrome bar: flex, align center, gap 7, padding `10px 12px`, background `oklch(.24 .012 160)`, colour `oklch(.68 .02 160)`, 12px. Dots 11px circles: `oklch(.62 .16 25)`, `oklch(.8 .14 85)`, `oklch(.7 .15 145)`. Title centred: `margin-inline: auto; padding-inline-end: 40px`.
- Screen: relative, min-height 214, padding `14px 16px 18px`. Prompt text colour `oklch(.76 .1 210)`.
- Log: list, margin `6px 0`; lines `→ building 142 files` (the file count at opacity .6), `→ uploading to <host>`, `✓ live at https://<host>`. Prefix `→ ` at opacity .6, `✓ ` at opacity 1. Host and URL in `<b>`: weight 400, colour `oklch(.92 .05 150)`, dotted underline, offset 3.
- Caret: inline block, 0.6em x 1.1em, `vertical-align: -0.2em`, green, `animation: blink 1s steps(1) infinite` (opacity 0 at 50%).
- Select (closed, only inside `@supports (appearance: base-select)`): inline-flex, align center, gap 4, padding `0 2px`, border 0 except `border-bottom: 1px dashed currentcolor`, radius 0, background none, colour `oklch(.9 .14 92)`; red `oklch(.76 .17 28)` when the chosen option is the risky one (production). `:focus-visible:not(:open)`: `outline: 1px solid currentcolor; outline-offset: 3px`. `::picker-icon { content: '▾'; font-size: 11px }`. `select > button { display: contents }`. `selectedcontent`: inline-block, `width: calc(n * 1ch + 2px)` where n = label length (7 for preview and staging, 10 for production), overflow hidden, nowrap; its `.desc` hidden.
- Picker: anchor it to the first prompt line (`anchor-name` on that paragraph via a per-instance CSS variable; `position-anchor`, `position-area: block-end`, `position-try-fallbacks: none`); `inline-size: anchor-size(width)`; margin `8px 0 0`; padding `0 0 6px`; border `1px solid oklch(.86 .14 150/.55)`; radius 4; background `oklch(.13 .012 160)`; colour green; font `400 13.5px/1.5`; shadow `0 16px 34px oklch(.03 .02 160/.6), 0 0 0 4px oklch(.175 .012 160), 0 0 22px oklch(.86 .14 150/.12)`; opacity 1, transition `opacity 120ms, display 120ms allow-discrete, overlay 120ms allow-discrete`; `@starting-style` opacity 0; closed opacity 0.
- Picker content: `optgroup label="deploy to"` containing `<legend><span>? deploy to</span><kbd>↑↓ enter</kbd></legend>` then options. Legend: flex space-between, gap 2ch, padding `5px 12px`, margin-bottom 4, `border-bottom: 1px dashed oklch(.86 .14 150/.35)`, colour `oklch(.76 .1 210)`, font inherited, weight 400; `kbd` font inherit, opacity .6.
- Option: relative, grid `11ch minmax(0,1fr)`, column-gap 2ch, padding `2px 12px 2px 26px`, `::checkmark` hidden. `::before` content `❯` at inline-start 10, opacity 0. Content: label (grid column 1) and description (column 2, opacity .5, ellipsis); wrap them in a `display: contents` span. Checked: colour `oklch(.9 .14 92)`. Risky option: colour `oklch(.76 .17 28)`. Hover and focus-visible: background green `oklch(86% .14 150)`, colour `oklch(.16 .02 160)`, `❯` visible, description opacity .7; risky: background `oklch(.72 .17 28)`, colour `oklch(.16 .02 30)`.
- Environments are data (see Props and Test data below): each has a name, a grey detail and a host; one can be marked risky (red).
- Hint: absolute in the screen, `inset: auto 22px 18px auto`, font `400 clamp(21px, 3.2vmin, 26px)/1 'Gochi Hand', 'Comic Sans MS', cursive`, colour `oklch(80% .06 150)`, label `rotate: -3deg`, not clickable, `aria-hidden`. Arrow: inline SVG (file below), height 145px, `inset: auto -6px calc(100% - 2px) auto` (`-16px` end when viewport < 560 px), `overflow: visible`, no fill, `stroke: currentcolor`, width 2.2, round caps and joins, `vector-effect: non-scaling-stroke`, animation `2.4s ease-in-out infinite` moving `translate` to `0 -4px` at 50%.

## Install

`pnpm add @reactivecss/core` (0.10.0, MIT). Create a client helper `ReactiveRuntime` that runs `import('@reactivecss/core').then(m => m.start())` once in `useEffect`. Render it inside the window with `<style>{rules}</style>`. Keep the rules in a TS string (not a `.css` file), whitespace-only formatting.

## Props (all content is data; the component holds none)

```ts
type TerminalEnvironment = { value: string; label: string; detail: string; host: string; danger?: boolean };
type TerminalProps = {
    title: string; prompt: string; command: string;
    environments: TerminalEnvironment[];
    files: string; hint: string; label: string;
    listTitle: string; listKeys: string;
    log: { building: string; uploading: string; live: string };
    name?: string; defaultValue?: string; stepMs?: number;
    onValueChange?: (e: TerminalEnvironment) => void;
};
```

Test data for the demo only: title "deploy — zsh", prompt "~/shop $", command "deploy --to", files "142 files", hint "change where it goes", label "Environment", listTitle "? deploy to", listKeys "↑↓ enter", log words building / uploading to / live at. Environments: preview "a fresh link for this branch" (preview-7f3a.example.test, default), staging "the team's test copy" (staging.example.test), production "the real shop, careful" (shop.example.test, danger).

## Behaviour (Reactive CSS rules, generated from the props)

The select is uncontrolled (`defaultValue`). The server text shows the default environment; the runtime overwrites it.

```css
[data-terminal] {
    --env: state("preview");
    --step: state(3);
    --tried: state(false);
    --tm-chars: 7; /* label length of the first environment */
    --attr-data-step: var(--step);
    --attr-data-tried: when(--tried, "yes", "no");
    --attr-data-tone: when(--env == "production", "danger", "normal");
}
[data-terminal] select { bind: --env; }
[data-terminal] select:on(change) { --tried: set(true); --step: set(1); }
[data-terminal]:when(--step == 1):on(after(700ms)) { --step: set(2); }
[data-terminal]:when(--step == 2):on(after(700ms)) { --step: set(3); }
[data-terminal]:changed(--env) selectedcontent {
    animation: terminal-type var(--tm-type-duration) steps(var(--tm-chars));
}
/* per environment: */
[data-terminal]:when(--env == "staging") { --tm-chars: 7; }
[data-terminal]:when(--env == "staging") [data-slot='host'] { text: "staging.example.test"; }
[data-terminal]:when(--env == "staging") [data-slot='url'] { text: "https://staging.example.test"; }
```

`@keyframes terminal-type { from { inline-size: 0 } }`. `selectedcontent` width is `calc(var(--tm-chars) * 1ch + 2px)`. `b[data-slot=host|url]` are in log lines 2 and 3.

Plain CSS by attributes: on `[data-tried='yes']` hide the hint (opacity 0, translateY 6px, 500 ms). By `[data-step]`: step 0..2 hide the later log lines and the next prompt with `display: none`; step 1 and 2 add animated dots (`::after`, `steps(4)` 900 ms, width to 3ch) to line 1 and line 2 respectively. `[data-tone='danger']` makes the select word red. Reduced motion: no typing, dots, blink, print, bob, fades.

- While the picker is open the log and last prompt drop to opacity .25 (150 ms), via `:has(select:open)`.
- Open: legend and each option get `animation: 1ms ease calc(0.07s * (-1 + sibling-index())) 1 both` from `visibility: hidden`.
- The log has `aria-live="polite"`.

## Implementation rules

- Real `<select>`, uncontrolled; Reactive CSS owns the state (no React state or timers).
- HYDRATION: render `<button><selectedcontent/></button>` only after hydration (`useSyncExternalStore(() => () => {}, () => true, () => false)`).
- Every base-select rule inside `@supports (appearance: base-select)`; write `select:open::picker(select)`; style by data attributes, not invented class names.
- Fallback: a plain native select with the same dashed underline and colours; the legend is hidden.

## Tokens (CSS variables on the root, with defaults)

`--terminal-bg` oklch(0.175 0.012 160); `-fg` oklch(86% 0.14 150); `-chrome-bg` oklch(0.24 0.012 160); `-chrome-fg` oklch(0.68 0.02 160); `-dot-close` oklch(0.62 0.16 25); `-dot-min` oklch(0.8 0.14 85); `-dot-max` oklch(0.7 0.15 145); `-prompt` oklch(0.76 0.1 210); `-accent` oklch(0.9 0.14 92); `-danger` oklch(0.76 0.17 28); `-danger-hover` oklch(0.72 0.17 28); `-danger-hover-fg` oklch(0.16 0.02 30); `-hover-fg` oklch(0.16 0.02 160); `-panel` oklch(0.13 0.012 160); `-panel-border` oklch(0.86 0.14 150 / 0.55); `-link` oklch(0.92 0.05 150); `-hint` oklch(80% 0.06 150); `-radius` 12px; `-font` the monospace stack; `-hint-font` 'Gochi Hand'; `-type-duration` 480ms; `-fade-duration` 500ms.

## Assets

- `components/forms/select/terminal/assets/hint-arrow.svg` (viewBox `0 0 180 145`, path `M165 142 C 186 80, 178 16, 12 12 M24 3 L10 12 L23 21`). Inline the same path in JSX so it can use `currentColor`.
- `components/forms/select/_assets/fonts/fonts.css` and `gochi-hand.woff2`: import `fonts.css` once; family name `Gochi Hand`.

## Browser support and fallback

Chromium (base-select 135+, `sibling-index()` 138+, anchor positioning). Elsewhere: plain native select; log replay still works.

## Accessibility

`aria-label="Environment"`, `aria-live` log, decorative parts `aria-hidden`, visible focus on the select word, forced-colors (`LinkText`, `Highlight`), `prefers-reduced-motion` removes typing, dots, caret blink, print, bob and fades.

## Verification checklist

1. Closed card matches the reference (colours, dots, caret, hint position).
2. Open picker: sits under the first prompt line at full width, lines print one by one, `❯` follows hover and focus, production is red.
3. Keyboard: Tab to the word, Enter or arrows to open, Escape closes, typed letters jump.
4. Change to staging and production: word types in with the right width, log replays, host updates, hint fades.
5. 375 px: card fits, picker fits, hint stays inside.
6. Reduced motion: no typing, dots, blink or bob.
7. Non-Chromium: plain select, no layout break.
8. No hydration warning in the console.
