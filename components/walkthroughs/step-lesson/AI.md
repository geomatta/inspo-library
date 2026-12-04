# Step lesson: AI spec

Path: `components/walkthroughs/step-lesson/`. Export: `StepLesson` plus types `StepLessonStep`, `StepLessonProps`, `StepLessonStageContext`. Client component. Depends on `react` and `cn` from `@/styles/utils` only.

## Anatomy (DOM order)

1. `<section aria-label={title} tabindex=0>` root (mono face), flex column, gap 16px.
2. `<header>`: heading (level `headingLevel`, default h2), description `<p>`, chips `<ul>`.
3. Grid (1 column; at `tablet` `3fr / 2fr`):
    - Stage: `role="group"` with `aria-label`, holds `stage(index, {playing})` and a bar with Pause/Play and Replay buttons (min 44px).
    - Rail: `<nav aria-label="Lesson steps">` > `<ol>` > `<li>` > `<button aria-current="step">` with a 44px numbered circle and the step title. A 2px line joins circles (accent up to the current step, border colour after).
    - Panel (tablet: column 2, spans both rows): bordered card with `aria-live="polite" aria-atomic="true"` containing one `<article id="{idPrefix}{id}">` per step; then Back and Next buttons.
4. Keyboard hints `<p>` with `<kbd>`.
5. "You'll learn" card: heading (step level) plus `<ul>` with check icons, 2 columns at `tablet`.

Panel article: label chip (mono, accent on 10% accent), step heading (`h{headingLevel+1}`), body, optional Key idea `<aside>` (border-l-4 accent).

## Layout (current; supersedes the older anatomy list above where they differ)

- Header: optional `eyebrow`, title and chips (icons allowed) on one row from `tablet`, description below.
- Two columns from `tablet`: left (stage card, rail card), right (fixed 20rem, 22rem at `desktop`): panel card, Back/Next, keyboard hints, "You'll learn" card. Mobile: same order, one column.
- Stage card: `role="group"`, ratio `--step-lesson-stage-ratio` (832 / 619) from `tablet`; Replay and Pause overlay top right (above the stage, in flow, on mobile; 44px targets).
- Rail card: "In this lesson" + "Step n of N"; `nav` > `ol` grid of N columns; 28px dots inside 44px buttons; a 1px line and a 2px fill line (`scaleX(current/last)`, transform only). On mobile the list is `N x 5.5rem` wide and scrolls.
- Panel: all articles in one grid cell (constant height). Header: "Step n / N" + label badge. Then heading, body, Key idea callout (sparkle), note callout (lightbulb for tip, none for next), "What changed" list (+ add, ~ mod, minus del; spoken as Added/Changed/Removed).
- "You'll learn": item `{ text, from }` ticks when step index >= from (sr-only "Reached:" prefix).
- Exports: `StepLesson`, `StepLessonIcon` (Phosphor, MIT) and the types `StepLessonStep`, `StepLessonProps`, `StepLessonStageContext`, `StepLessonChange`, `StepLessonChip`, `StepLessonGoal`, `StepLessonIconName`.

## Component and test data

- Component: layout, style, behaviour, props. No lesson content.
- Test data (`demo.tsx`, `assets/scene-01.svg` to `scene-10.svg`): lesson text, HUD numbers, packet routes, scene files, alt texts. The scenes are static layers; `demo.tsx` overlays animated packets with the same `viewBox` (`offset-path`, `offset-distance`, opacity; paused via `animation-play-state`; static under reduced motion). Scene art is drawn for a light canvas: the demo wraps it in `--step-lesson-scene-bg` (default #faf3e9).

## Values

- Tap targets: all buttons min 44x44px. Rail circle `size-11`. Rail item min width `min-w-28`.
- Panel padding 16px, 24px at tablet. Grid gap 16px, 24px at tablet.
- Timing: entrance `--step-lesson-duration` 240ms, easing `--step-lesson-ease` falling back to `--ease-out-soft`. Only `opacity` and `transform: translateY(8px -> 0)`.
- Auto-advance: `autoPlayInterval` 6000ms, stops on the last step.

## States

- Step: done (filled accent), current (accent border, shadow), future (border colour, muted).
- Back at step 0 and Next at the last step use `aria-disabled` and opacity .5, no-op (keeps focus). Next reads `Next: <next title>`, last reads `Lesson complete`.
- `playing`: true by default; Space or the button toggles; Replay remounts the stage (`key`) and sets playing true.
- Step source priority: `step` prop > URL hash (if `syncHash` and valid) > last user pick > `defaultStep`. Index is clamped.

## A11y contract

- Rail: `nav` with label, ordered list, `aria-current="step"` on the current button, button label `Step N: title` (visual text is `aria-hidden` to avoid double reading).
- Panel is a polite, atomic live region. Inactive articles are `aria-hidden` and `inert`, so only the active step is announced.
- Headings: title `h{level}`, steps and checklist `h{level+1}`. Do not skip levels around the component.
- Focus: visible 2px accent outline on every control and on the root. Root is focusable so Space works.
- Keyboard handler lives on the root `onKeyDown` (never `window`). Ignores events in input/textarea/select/contenteditable, with ctrl/alt/meta, or already `defaultPrevented`. Space is ignored on button/a/summary so native activation is kept. A stage with its own arrow-key widgets should call `preventDefault()`.
- Reduced motion: the entrance animation exists only inside `prefers-reduced-motion: no-preference`; scrolling the rail uses instant scroll. Stages must disable their own motion.
- Forced colours: current step has a thicker accent border and all controls have borders; no meaning is colour only (number, bold title, `aria-current`).
- WCAG 2.2 AA: text is `foreground` or `muted` on `surface` / `surface-raised`; target size 44px.

## Responsive and touch

Mobile first: stage, rail, panel stacked. The rail scrolls horizontally (`overflow-x-auto`, `overscroll-x-contain`) and keeps the current step centred by setting `scrollLeft` on the rail only (the page never scrolls). Two columns from a 1024px-wide container (container query, so the gallery width switch works), not the viewport. No hover-only UI. Default `touch-action` (page can scroll vertically over the rail).

## SEO and GEO

- Every step body is in the DOM at all times. Tradeoff: inactive steps share one grid cell and use `invisible` plus `aria-hidden` and `inert`, instead of the `hidden` attribute (the panel keeps a constant height). Reason: `hidden` content can be down-weighted or skipped by some crawlers and AI fetchers, `sr-only` is plain text in the DOM. Cost: a few extra nodes and a larger HTML payload for long lessons. Do not use `display:none` or conditional rendering.
- Stable section ids `{idPrefix}{step.id}` for citation anchors; `syncHash` makes `#<id>` deep links.
- `jsonLd` emits `HowTo` with `HowToStep` (`position`, `name`, `text`). `text` should be plain and factual. `<` is escaped in the JSON. Enable only when the lesson really is a how-to.
- No layout shift: stage area should reserve its aspect ratio (SVG with `viewBox`, `h-auto w-full`).
- Write step text as short, factual sentences that stand alone.

## Optimization

Client island for state only. No timers unless `autoPlay`. Hash read uses `useSyncExternalStore` (no effect, no state flash beyond hydration). Rail scroll effect runs only on step change. Stage cost is the caller's: animate only transform and opacity. A tiny inline `<style>` holds one keyframe, selected by a data attribute.

## Edge cases

- Empty `steps` is unsupported (render nothing yourself).
- Out-of-range `defaultStep`, `step` or hash are clamped or ignored.
- Duplicate step ids break hash sync and DOM ids: keep unique.
- With `syncHash` the step is derived from the hash after hydration, so the first paint is `defaultStep` (SSR-safe).
- In controlled mode the hash is written on user actions only; the parent owns `step`.
- Several lessons on one page: use `syncHash` on one only, and a different `idPrefix` per lesson.

## Do not change

- Rail semantics (`nav` > `ol` > button, `aria-current="step"`).
- Rendering all steps in the shared grid cell with `invisible` + `inert`.
- Key handling on the root, never on `window`.
- Only `transform` and `opacity` animate; no animation under reduced motion.

## Tokens

Colours: `color-surface`, `color-surface-raised`, `color-foreground`, `color-muted`, `color-border`, `color-accent`, `color-accent-foreground`. Type: `font-mono`, `font-weight-medium`, `font-weight-semibold`, `text-sm`, `text-base`, `text-lg`, `text-xl`, `text-2xl`, `tracking-tight`. Shape: `radius-card`, `radius-control`, `radius-pill`, `shadow-card`. Motion: `ease-out-soft` (read as a CSS variable with a fallback). Layout: `breakpoint-tablet`. Component variables: `--step-lesson-duration` (240ms), `--step-lesson-ease`. Component variables also: `--step-lesson-stage-ratio` (832 / 619), `--step-lesson-scene-bg` (#faf3e9), `--step-lesson-font-mono`. No missing tokens: durations have no theme token, so a component variable holds them.

## Credit

Inspired by https://designed-to-scale.vercel.app/ (designer @DilumSanjaya). Licence not stated; no code or assets copied.
