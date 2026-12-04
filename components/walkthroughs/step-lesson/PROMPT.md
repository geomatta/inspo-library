# Step lesson: prompt and checklist

## Copy-paste prompt

```text
Add the StepLesson component from components/walkthroughs/step-lesson to this project.
Read its AI.md first. Copy index.tsx; keep the `@/styles/utils` cn import.
Map the tokens listed in AI.md to this project's theme (colours surface, surface-raised,
foreground, muted, border, accent, accent-foreground; radii card, control, pill;
shadow-card; ease-out-soft; the `tablet` breakpoint). Add any missing token to the theme.
Use it for a lesson with <N> steps. Each step needs a stable id, title, optional railLabel,
label, body and optionally keyIdea, note ({title, body}) and changes ([{kind, text}]).
The stage render prop returns your HUD, one illustration per step and a legend; animate
only transform/offset-distance and opacity, driven by the step index and the `playing` flag.
The component is layout and behaviour only: keep scene art and text in your demo/page. Enable syncHash and jsonLd if this
is a public how-to. Keep all step text as real HTML. Do not add dependencies.
```

## Manual checklist

- Stage: changes per step, shows the step's scene; Pause freezes it, Play resumes, Replay restarts.
- Rail: numbers, labels, line fills up to the current step, current has `aria-current="step"`, click jumps.
- Panel: "Step n / N", badge, heading, body, Key idea, note and "What changed" change with the step (panel height stays constant); Next shows the next title; last step reads "Lesson complete".
- Back is inert on step 1.
- "You'll learn" ticks as steps are reached; header chips with icons render; HUD chips update per step.
- Scene: the SVG for the current step is shown (cross-fade), packets travel along the links, Pause freezes them, reduced motion shows them still.
- Keyboard: focus the lesson (Tab), Left/Right change steps, `R` replays, Space pauses and plays. Outside the lesson, no key is captured. Space on a focused button clicks it as usual.
- Focus ring visible on every control.
- Hash: with `syncHash`, `#connect` opens that step on load; clicking updates the URL; browser back does not fill with entries.
- View source / DOM: every step's text is present; JSON-LD `HowTo` is present when `jsonLd`.
- 375px: single column, rail scrolls sideways and keeps the current step centred, no horizontal page scroll, all buttons at least 44px, the page still scrolls vertically over the rail.
- Container 1024px and up (not viewport): stage left, panel right; the gallery Mobile 375 and Tablet 768 frames stay stacked.
- Reduced motion (OS setting or DevTools emulation): steps change instantly, no entrance animation, stage motion off.
- Dark theme (`.dark`): contrast holds.
- Screen reader: step change is announced once (the active step only).

## Assets

- `components/walkthroughs/step-lesson/assets/jetbrains-mono-latin-wght-normal.woff2`: JetBrains Mono latin variable font (SIL OFL 1.1). Load it with `@font-face` (`font-weight: 100 800`) and use it for the whole lesson via `--step-lesson-font-mono`.
- `components/walkthroughs/step-lesson/assets/scene-01.svg` to `scene-10.svg`: the ten scene illustrations (licence not stated, from https://designed-to-scale.vercel.app/ steps 1 to 10). Each has its own `viewBox`; render with `<img>` (`object-contain`) on a light canvas (`#faf3e9`) and overlay packets with the same `viewBox`. Packet routes are the link paths: browser-DNS `M-107.32,53.66 L-17.58,8.79`, browser-web `M-123.32,106.34 L-36.05,149.98 Q-28,154 -19.95,149.98 L94.42,92.79`, web-db `M184.68,47.66 L280.62,-0.31`, far browser-web (scene 9) `M-319.32,204.34 L-232.05,247.98 Q-224,252 -215.95,247.98 L94.42,92.79`. Speed 155 units/s; request circle r 4.3 fill #f3b47f, response #9fd28f, handshake r 3.6 fill #f4fbef stroke #2f8a43.
- Icons: Phosphor (MIT), inline in `index.tsx`.
