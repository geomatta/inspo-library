# Build plan: Rolling Number

- Status: built (11 instances, nested under components/text/rolling-number), 2026-12-11
- Source: https://rolling.kitlangton.dev/ (repo: https://github.com/kitlangton/rolling-number, docs: https://rolling.kitlangton.dev/llms.txt)
- Entry: library/entries/rolling-number.md
- Planned path: `components/text/rolling-number/<instance>/`
- Plan written: 2026-12-09, after reading the source page and its llms.txt.

## What it is

A library: `@kitlangton/rolling-number` 0.4.1. Interruptible rolling numbers with native browser animation playback, `Intl.NumberFormat` formatting (numbers and BigInt), React and Solid adapters, plus `RollingText` split-flap text. Licence MIT. Peer deps `react`, optional `solid-js`. Import `@kitlangton/rolling-number/styles.css` once. Usage: `<RollingNumber value={value} />`.

## Source rule

The source is a library with install steps. Install it, pin the version, list it in `meta.ts` `dependencies`, build each instance with it. Do not re-create the rolling. Needs George's approval as a new dependency. The library is older than the release age rule, so no exclude needed.

Note: Torph has an odometer plugin that overlaps. Rolling Number is its own library; build both only if you want both.

## Instances (one folder each)

1. Time counter (ms, live)
2. Studio tee: shop price and Buy
3. Revenue (`$8,240`, currency)
4. Likes (tap, hold for SUPER LIKE)
5. Team plan with seats stepper (price per seat)
6. Event stream (BigInt, `9,007,199,254,740,993`)
7. Upload progress (percent)
8. Weather (negative decimal, `-4.5°C`, plus / minus)
9. Invoice with currency switch (USD / EUR / JPY / GBP)
10. Audience followers (`Go viral` button)
11. Odometer scrub (continuous input, drag)

Options panel on the page (duration and spring) become props, not instances. Check the repo README for `RollingText` split-flap; if it has a demo on the page, add it as instance 12.

## Approach

- `'use client'` island with the React adapter. Parent is a server component.
- The library already renders an `sr-only` semantic value and an `aria-hidden` animated layer; keep that, and document it for SEO and GEO.
- Reduced motion: the page uses `data-reduced`; check the library flag and wire it to `prefers-reduced-motion`.
- Duration and spring from `--rolling-number-*` variables that default to project tokens.
- Test data (names, prices, copy) only in `demo.tsx`.

## Verify at build

Compare against the source in the browser: digit height, roll duration (500 ms default on the page), spring curve. Record in `reference/compare.md`.

## Decisions (George, 2026-12-10)

- Plan approved. The dependency is approved: add it pinned and list it in `meta.ts` `dependencies`.
- Build all instances (no first batch).
- Look and behaviour must match the source exactly: verify each instance against the source in the browser (see Verify at build).
