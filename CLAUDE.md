# inspo-library: rules for Claude

Read `docs/PLAN.md` for the plan. This file holds the rules that apply on every task.

## Scope

- Personal public repo. Never add client code, client names, client designs or employer-internal code.
- Never name a private starter, a company or its packages in any file.
- Git author is set locally to the personal identity. Do not change it.

## Commands

`add <url>`, `build <entry>`, `find <need>`, `use <component>`, `patterns`, `help`. Run them through the `inspo` skill (repo `geomatta/geostudio`).

`build queue`: read `library/build-queue.md` (links tagged Rebuild), group the items by type, drop anything that is not reusable website UI (see Component standard), and show George each item's plan (`library/build-plans/<slug>.md`) for approval. Build nothing before George approves. A build PR removes the built items and their plans from the queue.

Build plans: write them only when George triggers `build queue`, never when a link is submitted. For each queued item without a plan, open the source, then write `library/build-plans/<slug>.md` (source URL, planned path, type, instances, approach, tokens, checks, open questions, status `proposed`) and append `| plan <path>` to its queue line. Set status to `approved` only after George says so.

## Library

- Every link gets `library/entries/<slug>.md` and one line in `library/index.md`.
- An entry can have several types. When a link is unclear or not readable as text, open it in the Chrome DevTools browser before choosing types and tags.
- Reuse tags from `library/taxonomy.md` before adding new ones.

## Component standard

- Path: `components/<category>/<sub-category?>/<name>/` with `index.tsx`, `demo.tsx`, `meta.ts`, `README.md`, `AI.md`, `PROMPT.md`, `reference/`.
- React + TypeScript + Tailwind. Copy-paste: the instance folder plus the `_shared` files it imports. Own implementation inspired by the source; credit the source URL and license in the README.
- Shared code: never duplicate code between instances. Whatever two or more instances can share (hooks, math helpers, a runtime, a spring) goes in a `_shared` folder: `components/<category>/_shared/` for the whole category, or `components/<category>/<library>/_shared/` for one library. Instances import it by relative path. List the shared files in the instance's README, `AI.md` and `PROMPT.md` ("Shared files" section); the registry shows them in the code tab. When a duplicate shows up (a copied helper, a SonarCloud duplication finding), move it to `_shared` instead of excluding or accepting it. The same goes for anything else in this repo that can be shared.
- Allowed dependencies: `react`, `class-variance-authority`, `clsx`, `tailwind-merge`, `@radix-ui/react-slot`, `tw-animate-css`. Ask George before any other library. A library that the source itself is built on (George's rule above) is approved by that rule: add it, pin its version, list it in `meta.ts` `dependencies`. `pnpm-workspace.yaml` sets a minimum release age; a package younger than that goes in `minimumReleaseAgeExclude` with George's approval (done for `img-auto-parallax` and `vgpu`).
- Merge classes with `cn()` from `@/styles/utils`. Alias `@/*` is `./src/*`.
- Tokens: use only tokens defined in `src/styles/theme.css`. Never use Tailwind default classes (`bg-gray-100`, `md:`, `shadow-md`): ESLint flags them. Breakpoints are `tablet` (1024px) and `desktop` (1440px).
- A component may expose its own CSS variables that default to project tokens. List every token used in `meta.ts` (`tokens`) and `AI.md`.
- Mobile-first: pointer events for swipe/drag, tap targets at least 44 px, nothing hover-only, handle `touch-action` and safe areas.
- Accessibility: WCAG 2.2 AA, ARIA Authoring Practices pattern, full keyboard support, visible focus, `prefers-reduced-motion` fallback.
- Build a component only when George asks or agrees. Suggest a build only for pieces reusable in website design and implementation (selects, steppers, media, navigation, layout patterns). Never build or suggest games, game mechanics or one-off art pieces as components; those stay entries.
- Instances and fidelity:
  - Build every unique example the source shows, each as its own component instance (its own folder and full file set). A variation that only adds extra functionality is documented in `AI.md` (how to add it), not built.
  - Copy the source's look and behaviour exactly: open the URL in the Chrome DevTools browser, take screenshots of the original and of the instance, compare side by side, and measure values with `evaluate_script`. Repeat until they match (at most 3 rounds), then record the result in `reference/compare.md`.
  - Each instance sits in a neutral container in its demo (neutral = project surface tokens, not the source's page colours), and has its own tokens: CSS variables named `--<instance>-*` that default to project tokens or to the source's measured values. List them in `meta.ts` (`tokens`) and `AI.md`.
  - Assets (fonts, patterns, images, SVGs, icons): download them from the source through the browser (DevTools) into the instance's `assets/` folder and build the instance with the same files. Record each asset's origin URL and licence (or "not stated") in the README.
  - Source is a library with install and usage steps (a web component, a CSS runtime): install that library and build the instance with it. Do not re-create what it renders. Document the install and usage steps in the README, `AI.md` and `PROMPT.md`. When the source shows several snippets (vanilla, Vue, React), use the one that fits this stack (React/Next.js). If it is not a library, copy the functionality and style.
  - Separate component from test data. The component is layout, style and behaviour, and takes content through typed props. Names, prices, photos and copy text are test data and live only in `demo.tsx` and `assets/`. State the split in `AI.md` and the README.
  - Asset licences: a source asset with no stated licence that is an icon is replaced by a similar icon from an openly licensed set (record the set and licence). Other unlicensed assets (illustrations, photos) need George's decision.
  - `PROMPT.md` is a self-contained prompt for an AI: what to build, exact values, the list of `assets/` files with their paths, tokens, features, states, and the verification checklist.
  - The gallery detail page shows the demo, features, tokens, code, the `PROMPT.md` with a copy button, and the assets. Source links open in a new tab.
- Every component covers, and documents in `AI.md`:
  - Design tokens: only theme tokens; list them in `meta.ts`.
  - SEO: semantic HTML, real `<a>` links, real text in the DOM (no canvas-only text), correct heading levels, images with `width`, `height` and `alt`, no layout shift.
  - GEO (AI search): content that machines can quote: plain factual text, clear headings, stable ids, optional JSON-LD hook where the pattern has a schema.org type.
  - Accessibility: WCAG 2.2 AA, ARIA Authoring Practices, keyboard, focus, reduced motion, forced-colors.
  - Animation: animate `transform` and `opacity`, durations and easings from tokens, interruptible, `prefers-reduced-motion` fallback.
  - Optimization: no dependency beyond the allowed set, server component by default with a small `'use client'` island only where state is needed, lazy-load heavy parts, passive listeners, no work per frame outside the animation.
  - Mobile: see above.
  - Documentation: `README.md` for developers, `AI.md` and `PROMPT.md` for AI.
- Verify in the isolated Chrome DevTools browser after the first full build, then after each fix round, at most 3 rounds. Record results in `reference/compare.md`. No automated test suite.

## Gallery

- Analytics and Speed Insights belong in `src/app/layout.tsx` only, never inside a component.
- `src/lib/registry.generated.ts` and `src/lib/previews.generated.ts` are generated by `scripts/build-registry.mjs`. Do not edit.
- Category cards show the real `demo.tsx` as a live preview (`src/components/card-preview.tsx`), mounted only while the card is on screen. Set `preview: false` in `meta.ts` when a demo is too tall or static to read at card size. A demo that only moves when someone acts gets a `preview.tsx` next to it (default export, wraps `<Demo />` and plays a looping script with `useScenario` from `components/_shared/preview-scenario.ts`); the card uses it instead of `demo.tsx`, the detail page keeps the interactive demo. A preview must not touch the URL, open tabs or add page-level markup (give the demo a `preview` prop to switch those off).

## Working rules

- Commit when George says "commit", at once and without a confirmation prompt: the word is standing permission. Commit only on that word. Push only when George says "push".
- Library content has its own branch, `content`. Slack intake runs and web adds are the one exception to the branch and commit rules: they create `intake/<date>-<time>` or `web/<slug>` from `content`, commit the new entries and open a PR to `content` that merges itself once every check passes (standing permission from George, 2026-12-07); on any failure the PR stays open. The workflow `promote-content.yml` then opens `content` → `develop` and `content` → `main` PRs that auto-merge with a merge commit (never squash). Code never goes on `content`. Steps in the skill's `references/slack.md`; design in `docs/PLAN.md`.
- Every reply and DM from the Slack intake goes out as the Inspo bot (`scripts/slack-post.mjs`), never as George. If the bot cannot post, the run reports the error and posts nothing.
- Branches: `main` production, `develop` integration. Feature branches `feature/<name>` from `develop`. Create branches without asking when the work needs one (standing permission from George, 2026-12-09, this repo only).
- Ask before adding a library or installing a skill.
- Stop any dev server you start when the task is done.
- Never use the Vercel MCP for this project (it is logged into a work account).
- Inspiration searches: when George asks to find inspiration or examples on the web, log every useful link you found as a library entry (`library/entries/<slug>.md` plus one line in `library/index.md`), except links already in the library (check `library/index.md` first). Say in the entry when the page was only seen in a search listing (standing permission from George, 2026-12-09, this repo only).
