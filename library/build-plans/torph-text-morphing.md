# Build plan: Torph text morph

- Status: built (36 instances, nested under components/text/torph), 2026-12-11
- Source: https://torph.lochie.me/ (examples: https://torph.lochie.me/examples, repo: https://github.com/lochie/torph)
- Entry: library/entries/torph-text-morphing.md
- Planned path: `components/text/torph-morph/<instance>/`
- Plan written: 2026-12-09, after reading the home and examples pages.

## What it is

A library: `<TextMorph />` animates text changes so characters stay continuous instead of swapping. Import `torph/react`. Licence MIT (GitHub). Version 0.2.0, published 2026-12-03, older than the 3-day release age rule, so no exclude needed.

## Source rule

The source is a library with install steps. Install it, pin the version, list it in `meta.ts` `dependencies`, and build each instance with it. Do not re-create the morph. Needs George's approval as a new dependency.

## Instances (one folder each)

The home page and examples page show these:
1. Basic text swap (status text, "Transaction Safe" / "Copied", sentences)
2. Currency / price change (`$4.20`)
3. Odometer plugin (counter and number change)
4. Mask plugin
5. Blur plugin
6. Trend plugin (up and down numbers)
7. Slot plugin
8. Flap plugin
9. Multilingual text (Latin, Cyrillic, Arabic)
10. Numeric input (Numora input, `123,456`)
11. Long paragraph morph

Plugins ship inside the library; check the docs page for the exact import for each. The list needs a re-check against `/examples` and `/plugins` at build time, since the pages render several demos together.

Variants that only add behaviour go in `AI.md`, not into their own instance. Candidate: item 11, if it is the same component with longer text.

## Approach

- `'use client'` island around `TextMorph`. Parent stays a server component.
- Component takes the text and options through typed props; demo strings only in `demo.tsx`.
- Real text stays in the DOM. Check what the library renders for screen readers and add `aria-live` / `aria-label` where it does not.
- Reduced motion: check library support; otherwise swap text without the morph.
- Document install and usage in README, `AI.md`, `PROMPT.md`; copy the React snippet from the source.

## Verify at build

Compare each instance with the source in the browser; measure duration and easing; record in `reference/compare.md`.

## Decisions (George, 2026-12-10)

- Plan approved. The dependency is approved: add it pinned and list it in `meta.ts` `dependencies`.
- Build all instances (no first batch).
- Look and behaviour must match the source exactly: verify each instance against the source in the browser (see Verify at build).

## Scope finding (2026-12-10)

The earlier list of 11 instances was a guess from page text. The real source (`site/src/surfaces/examples/entries.tsx` in https://github.com/lochie/torph) has 37 demos on `/examples`, and the library ships 27 plugins (blur, mask, odometer, trend, slot, flap, roll, scramble, and more). "Build every unique example" would mean about 37 instances. Waiting for George to confirm the scope. `torph@0.2.0` is already installed on branch `feature/torph-morph` (Node 24 needed for pnpm here).
