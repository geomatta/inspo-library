# Designed to Scale: System Design course

- URL: https://designed-to-scale.vercel.app/
- Added: 2026-12-03
- Kind: course, demo
- Field: tech
- Purpose: knowledge, buildable
- Topic: interaction, layout, navigation, motion, interactive-learning
- Tech tags: SVG, isometric-illustration, step-through-lesson, bundled-SPA
- License: not stated. Designed by @DilumSanjaya (credit on the page).

## What it is

"System Design", an interactive course with 40 lessons in nine chapters (Foundations, Scaling, Data & Storage, Communication, Reliability, Architecture, Security, Shipping, Whole Systems). Sections: Learn, Practice, Design Lab, Cheatsheets. The page needs JavaScript to render: the first load returns only the title. The first lesson, "How a Request Travels", is a 10-step animated walkthrough of one page load (DNS, connect, request and server, download, total) with live timing cards.

## Why it is good

- The lesson is a stage plus a step list: a large isometric SVG scene on the left, the explanation for the current step on the right, and a clickable step rail below.
- Each step has a label (for example PROBLEM), a "Key idea" card and a "You'll learn" checklist.
- Keyboard shortcuts printed in the UI: arrows for steps, R replay, Space pause, Ctrl K search.
- A warm paper-like theme with chunky outlines, coloured chapter folders, a monospace face (JetBrains Mono), light and dark toggle and a language switch.
- Progress tracked per lesson and per chapter (0 / 40).

## Technique

- About 110 inline SVGs (no canvas); animation is driven by the current step.
- Hash routes (`#/request-lifecycle/2`), so each step has its own URL.
- Chapter sidebar with counters, a searchable lesson index, and a footer progress link.

## When to use it

- A pattern for teaching one idea per step with an animated diagram.
- A stepper plus stage layout for any walkthrough, tour or explainer.

## Related

- None yet.

## Linked component

- `components/walkthroughs/step-lesson` (own implementation inspired by this link; see its `reference/compare.md`)
