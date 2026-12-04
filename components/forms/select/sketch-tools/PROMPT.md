# Prompt: build "Sketch tools" (fan-out customizable select that redraws a line)

Build a React + TypeScript client component `SketchTools` (libraries: react and `@reactivecss/core`). A white card "Sketch" (sub line "Pick a tool and the line draws itself again.") with a dotted paper holding one curved SVG line, and below it a round tool button (a real `<select>`). Opening it fans five round tool options out above the button in an arc: Pencil, Pen (selected), Marker, Highlighter, Chalk. Choosing one redraws the line with that tool's look, wiping in from the left.

## Look (exact)

- Card: max width 444px, padding 20px, radius 18px, bg white, shadow `0 1px 2px oklch(0 0 0 / .05), 0 14px 34px oklch(.3 .02 260 / .09)`, font `system-ui, -apple-system, 'Segoe UI', sans-serif` 15px/1.5, colour `oklch(.24 .01 260)`. h2 17px/650, letter-spacing -0.01em, margin 0. Sub 13px, opacity .7, margin-top 2px. Head margin-bottom 16px.
- Paper: grid, centred, height 150px, radius 14px, overflow hidden, bg `radial-gradient(oklch(.24 .01 260 / .16) 1px, transparent 1.6px) 7px 7px / 14px 14px, oklch(.985 .004 90)`. Inside: svg `viewBox="0 0 300 110"`, width 92%, `overflow: visible`, path `M14 78 C 52 12, 104 10, 134 56 S 212 116, 286 34` (file `assets/stroke-line.svg`).
- Stroke look by tool (test data, given as `tools` props) (stroke colour / width in svg units / opacity / dash / cap): pencil `oklch(40% .01 260)` / 2 / .85; pen `oklch(34% .15 262)` / 3.4; marker `oklch(63% .21 25)` / 10; highlighter `oklch(90% .18 105)` / 20 / .8 / cap butt; chalk `oklch(58% .03 250)` / 7 / dash `0.5 8`. `fill: none`, `stroke-linejoin: round`, default cap round, transition `stroke 300ms, stroke-width 300ms, stroke-opacity 300ms`.
- Nib (icon in the button and options): svg `viewBox="0 0 40 24"`, path `M4 17 C 12 4, 24 22, 36 7` (file `assets/nib-wave.svg`), `overflow: visible`, width 34px (30px in options), same tool look but stroke width = tool width x 0.55.
- Tools row: flex, centre, margin-top 16px. Select `appearance: base-select` (also on `::picker(select)`): grid, centre, 64x64, padding 0, 1px border `oklch(.24 .01 260 / .12)`, radius 50%, bg white, shadow `0 6px 16px oklch(.2 .02 260 / .14)`, cursor pointer, transition `scale 200ms cubic-bezier(.3,1.5,.5,1), box-shadow 200ms`; hover `scale: 1.05`; `:open` `scale: .9` and shadow `0 2px 6px oklch(.2 .02 260 / .14)`; focus ring `2px solid oklch(.55 .17 255)`, offset 3px. `<button><selectedcontent/></button>`, button `display: contents`; selectedcontent grid centred; its `span` (label) hidden; `::picker-icon` display none.
- Picker: `position-area: top; position-try-fallbacks: none`, 330px x 170px, margin `0 0 -32px`, padding 0, no border/bg/shadow, `overflow: visible`, `transition: display 450ms allow-discrete, overlay 450ms allow-discrete`.
- Option: absolute, `inset: auto auto -30px calc(50% - 31px)`, grid, `place-items: center; align-content: center`, gap 1px, 62x62, padding 0, 10px/600, radius 50%, 1px border `oklch(.24 .01 260 / .1)`, bg white, shadow `0 8px 20px oklch(.2 .02 260 / .18)`, outline none, hide `::checkmark`. Angle `a = (index - 2) * 36deg` with index 0..4 (set `--i` inline, do not rely on `sibling-index()`). Open: `transform: rotate(a) translateY(-118px) rotate(-a)`. Closed and in `@starting-style` for open: `rotate(a) translateY(0) rotate(-a) scale(.3)` with opacity 0. Transition: `transform 460ms cubic-bezier(.3,1.45,.5,1) <0.035s * index>, opacity 220ms <0.035s * index>, scale 180ms, background-color 180ms, color 180ms`; closed state has delay 0. Hover/focus-visible `scale: 1.12`. Checked: bg `oklch(.24 .01 260)`, colour `oklch(.98 0 0)`.
- Options in order: pencil "Pencil", pen "Pen", marker "Marker", highlighter "Highlighter", chalk "Chalk". Each holds a nib svg and a `<span>` label.

## Install

`pnpm add @reactivecss/core` (0.10.0, MIT). Add a client helper that starts it once:

```tsx
'use client';
import { useEffect } from 'react';
let started = false;
export function ReactiveRuntime() {
    useEffect(() => {
        if (started) return;
        started = true;
        void import('@reactivecss/core').then((m) => m.start());
    }, []);
    return null;
}
```

Render `<ReactiveRuntime />` and `<style>{reactiveCss}</style>` inside the card. Keep `reactiveCss` in a TS string (not a `.css` import), not minified.

## Component and test data

The component is the layout, style and behaviour. The tools, their looks and the copy are test data passed as props.

```ts
type SketchTool = {
    value: string; // letters, digits, - and _
    label: string; color: string; width: number;
    opacity?: number; dash?: string; cap?: 'round' | 'butt' | 'square';
};
type Props = {
    tools: SketchTool[]; title: string; subtitle: string; defaultValue: string;
    toolLabel?: string; // default "Tool"
    onChange?: (tool: string) => void; name?: string; className?: string;
};
```

Test data for the demo: pencil `oklch(40% .01 260)` / 2 / opacity .85; pen `oklch(34% .15 262)` / 3.4; marker `oklch(63% .21 25)` / 10; highlighter `oklch(90% .18 105)` / 20 / opacity .8 / cap butt; chalk `oklch(58% .03 250)` / 7 / dash `0.5 8`. Title "Sketch", subtitle "Pick a tool and the line draws itself again.", defaultValue `pen`.

## Behaviour (Reactive CSS rules, exact)

The card has `data-initial={defaultValue}` and `data-sk-id={useId()}`. The stroke svg renders `data-tool={defaultValue}`. The select is uncontrolled (`defaultValue`), has `data-part="fan"`, inline `--sk-n` (tool count), and each option has inline `--sk-i` (its index).

```css
[data-sketch-tools] { --sk-tool: state(attr(data-initial, "")); }
[data-sketch-tools] [data-part='fan']:on(change) { --sk-tool: set(event(value)); }
[data-sketch-tools] [data-part='stroke'] { --attr-data-tool: var(--sk-tool); }
[data-sketch-tools]:changed(--sk-tool) [data-part='stroke'] { animation: sketch-tools-draw 700ms cubic-bezier(0.6, 0, 0.3, 1) 1; }
```

Plain CSS keyframes `sketch-tools-draw`: from `clip-path: inset(-20% 100% -20% 0)` to `inset(-20% 0)`. Per tool, React renders one plain rule: `[data-sk-id="<id>"] [data-tool="<value>"] { --sk-sc: <color>; --sk-sw: <width>; --sk-so; --sk-sd; --sk-cap }` (only the fields the tool has). Strip `; { } < > \ " '` from the values. The stroke and nib paths read those variables. Under reduced motion set `animation: none !important` on the stroke.

Fan angle per option: `calc((var(--sk-i) - (var(--sk-n) - 1) / 2) * 36deg)`.

React only forwards `onChange`, renders the per-tool style and the hydration guard: render `<button><selectedcontent/></button>` only after hydration (`useSyncExternalStore(()=>()=>{},()=>true,()=>false)`).
Style custom parts with `data-part` / `data-tool` attributes (ESLint forbids invented class names). Write `select:open::picker(select)`, never `:popover-open`. Wrap base-select rules in `@supports (appearance: base-select)`.

## Tokens

`--sketch-tools-*` on the root, default as above: font, ink, muted-opacity, card-bg, card-radius, card-shadow, paper-bg, paper-dot, paper-radius, button-bg, button-line, option-line, active-bg, active-ink, accent, fan-radius (118px), fan-duration, fan-ease. Per-tool looks are props, not tokens.

## Assets

- `components/forms/select/sketch-tools/assets/stroke-line.svg` (the line, `viewBox 0 0 300 110`)
- `components/forms/select/sketch-tools/assets/nib-wave.svg` (the nib, `viewBox 0 0 40 24`)
Both are inlined in JSX so each tool can restyle the stroke through CSS; keep the files as the source of truth for the paths. No fonts.

## Fallback and a11y

Without base-select: a normal native select with the tool names; the line still redraws. `aria-label="Tool"` on the select, nibs `aria-hidden`, labels are real text. 2px focus ring. `prefers-reduced-motion` removes transitions and the wipe. Forced colors: `CanvasText` strokes and borders, `Highlight` for checked.

## Verify

1. Closed: round button with the Pen nib, navy line on the dotted paper.
2. Open: five circles fan out above the button in an arc with a stagger, Pen is dark with a faint nib; the button shrinks to .9.
3. Hover an option: grows to 1.12. Pick Marker: the line becomes thick red and wipes in from the left over 700ms.
4. Check each tool's look (pencil thin grey, highlighter wide yellow with butt cap, chalk dotted).
5. Keyboard: Tab, Space/Enter, arrows, Enter, Escape. 375px: card fits (fan is 330px wide). Reduced motion respected. Compare with the reference screenshot.
