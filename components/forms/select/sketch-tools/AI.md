# Sketch tools: AI spec

## Anatomy

`article[data-sketch-tools]` > `header` (h2, `p[data-part=sub]`), `div[data-part=paper]` > `svg[data-part=stroke][data-tool]` (one path), `div[data-part=tools]` > `select[data-part=fan]` (`button > selectedcontent` after hydration, then 5 `option`s each with `svg[data-part=nib][data-tool]` + `span` label).

## Measured values

- Card: max 444 px, padding 20, radius 18, white, shadow `0 1px 2px oklch(0 0 0/.05), 0 14px 34px oklch(.3 .02 260/.09)`, font system-ui 15/1.5, ink `oklch(.24 .01 260)`. h2 17/650 (-0.01em). Sub 13px, opacity .7, margin-top 2. Head margin-bottom 16.
- Paper: grid centre, height 150, radius 14, overflow hidden, bg `radial-gradient(oklch(.24 .01 260 / .16) 1px, transparent 1.6px) 7px 7px / 14px 14px, oklch(.985 .004 90)`. Stroke svg width 92%, `overflow: visible` (the thick strokes are clipped by the paper). viewBox `0 0 300 110`, path `M14 78 C 52 12, 104 10, 134 56 S 212 116, 286 34`.
- Stroke look, filled from each tool (CSS variables `--sk-sc` colour, `--sk-sw` width in svg units, `--sk-so` opacity, `--sk-sd` dasharray, `--sk-cap`): pencil `oklch(40% .01 260)`, 2, .85; pen `oklch(34% .15 262)`, 3.4; marker `oklch(63% .21 25)`, 10; highlighter `oklch(90% .18 105)`, 20, .8, butt cap; chalk `oklch(58% .03 250)`, 7, dash `0.5 8`. Round joins. Transition 300 ms on stroke, stroke-width, stroke-opacity.
- Nib svg: viewBox `0 0 40 24`, path `M4 17 C 12 4, 24 22, 36 7`, width 34 (30 inside options), stroke width = tool width x 0.55, same colour/dash/cap rules.
- Button: 64x64 circle, 1px `oklch(.24 .01 260 / .12)`, white, shadow `0 6px 16px oklch(.2 .02 260 / .14)`, no padding, `::picker-icon` hidden. Transition `scale 200ms cubic-bezier(.3,1.5,.5,1), box-shadow 200ms`. Hover scale 1.05. Open: scale .9, shadow `0 2px 6px oklch(.2 .02 260/.14)`. Focus ring 2px `oklch(.55 .17 255)`, offset 3. Content: the selected nib, centred; the label is hidden.
- Tools row: flex centre, margin-top 16.
- Picker: `position-area: top`, no fallbacks, 330 x 170, margin `0 0 -32px`, padding 0, no border, bg or shadow, overflow visible, transition only `display`/`overlay` 450 ms allow-discrete.
- Option: absolute, `inset: auto auto -30px calc(50% - 31px)`, grid centre, gap 1, 62x62 circle, 1px `oklch(.24 .01 260 / .1)`, white, shadow `0 8px 20px oklch(.2 .02 260 / .18)`, 10px/600. Angle `a = (index - 2) x 36deg` (index 0..4, so -72, -36, 0, 36, 72). Open transform: `rotate(a) translateY(-118px) rotate(-a)`. Closed (and `@starting-style`): `rotate(a) translateY(0) rotate(-a) scale(.3)`, opacity 0. Transition: transform 460 ms `cubic-bezier(.3,1.45,.5,1)` delayed `0.035s x index`, opacity 220 ms same delay, scale 180, background 180, colour 180. Hover/focus scale 1.12. Checked: bg `oklch(.24 .01 260)`, text `oklch(.98 0 0)`.

## Component and test data

- Component: paper, stroke, round select, fan layout, redraw wipe, hydration guard, the CSS-variable contract below.
- Test data: in `demo.tsx` only. Tool ids, labels, colours, widths, opacity, dash, cap, title, subtitle, start tool. `index.tsx` has no sample content (default strings: aria-label `Tool` and select name).
- A tool's look is data. `toolCss()` emits one rule per tool, `[data-sk-id="<id>"] [data-tool="<value>"] { --sk-sc; --sk-sw; --sk-so; --sk-sd; --sk-cap }`, which styles the stroke and the nibs. Values are stripped of `; { } < > \ " '`; tool ids keep letters, digits, `-` and `_`.

```tsx
type SketchTool = {
    value: string; label: string; color: string; width: number;
    opacity?: number; dash?: string; cap?: 'round' | 'butt' | 'square';
};

<SketchTools
    tools={[{ value: 'pen', label: 'Pen', color: 'oklch(34% 0.15 262)', width: 3.4 }]}
    title="Sketch"
    subtitle="Pick a tool and the line draws itself again."
    defaultValue="pen"
    toolLabel="Tool"
    onChange={(tool) => {}}
/>
```

## Behaviour (Reactive CSS, `reactive.ts`)

Runtime: `@reactivecss/core` 0.10.0, started by `<ReactiveRuntime />`. Rules are a TS string rendered in `<style>`. State lives on the card.

| Rule | Feature | What it does |
|---|---|---|
| `--sk-tool: state(attr(data-initial, ""))` | `state()`, `attr()` | The chosen tool id, read once from `data-initial`. |
| `fan:on(change) { --sk-tool: set(event(value)) }` | `:on()`, `event()` | The select writes the state. |
| `stroke { --attr-data-tool: var(--sk-tool) }` | `--attr-*` | Writes `data-tool` on the stroke, so the generated per-tool rule applies. |
| `card:changed(--sk-tool) stroke` | `:changed()` | The redraw wipe (700 ms, keyframes `sketch-tools-draw`). |

Plain CSS: card, paper, stroke and nib styling from `--sk-*` variables, fan layout, keyframes, reduced motion (`animation: none !important` on the stroke), forced colors.

Stays React: only `onChange` forwarding, the hydration guard, and the generated per-tool `<style>` (data to CSS; Reactive CSS cannot index a list of tools).

- The fan angle uses `--sk-i` (inline per option) and `--sk-n` (inline on the select, the tool count): `(i - (n - 1) / 2) * 36deg`. The original uses `sibling-index()`; inline indices work without that function.
- Hydration: `<button><selectedcontent/></button>` after hydration only (`useSyncExternalStore`).
- Estimated: none of the keyframes were missing (wipe is known).

## A11y contract

Real select, `aria-label` from `toolLabel`. Nibs are decorative (`aria-hidden`); each option has a text label (Pencil, Pen, ...) that screen readers read. Option text is visible in the fan (10 px; consider raising for low vision via a wrapper token if needed). 2px focus ring. Keyboard: native (Space/Enter open, arrows, Enter choose, Escape close). Forced colors: strokes `CanvasText`, checked `Highlight`.

## Mobile / touch

Options are 62 px circles, the button 64 px (both above 44). The fan spans 330 px, so keep the card at least that wide or the fan overflows the viewport on tiny screens (the picker is a popover and stays on top). No hover-only function.

## SEO / GEO / performance

The line and nibs are decorative SVG; the tool names are real text in the options. No layout shift (fixed paper height, fixed button size). No dependency, no per-frame JS (CSS transitions, one WAAPI animation per change).

## Edge cases

Many tools: the arc spreads by 36 deg per option around the middle, so past five it grows beyond 180 deg; pass a smaller `--sketch-tools-fan-radius` or limit the count. A tool without `color` or `width` does not type-check. Browsers without base-select: native select.

## Do not change

Hydration guard, `select:open::picker(select)` style forms (`:open` on the select, never `:popover-open`), `@supports` wrapper, `data-part` and `data-tool` hooks, real options.

## Tokens

`--sketch-tools-*` (18 tokens, see `meta.ts`), aliased on the root as `--sk-*`.

## Extra functionality (documented, not built)

- Draw on a canvas with the chosen tool (needs pointer events and a canvas layer; keep a text alternative).
- More tools: add an entry to `tools`.
- Eraser option that wipes the line out (animate `clip-path` in reverse).
- Persist the last tool in localStorage.
