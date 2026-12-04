# Step lesson: verification

Source: <https://designed-to-scale.vercel.app/> (lesson "How a Request Travels", 10 steps; licence not stated). Chrome DevTools browser, dev server. Screenshots: `source-1440.png` (step 5), `component-1440.png` (step 5), `component-375.png` (step 5). Earlier basic round (round 1, simple diagram) is replaced by this one.

## Round 1 (scenes, layout)

| Point | Source | Component | Result |
| --- | --- | --- | --- |
| Scene illustrations, 10 steps | isometric laptop, DNS, web server, database, labels, grid | the source's own `stage-svg` per step (assets/scene-01..10.svg), cross-faded | match (visually identical in step 5 screenshot) |
| Packets | JS engine, orange request, green response, ping ring | CSS `offset-path` loops on the same link paths, same colours and radii (4.3 / 3.6) | close; the source randomises flows, ours loops |
| HUD chips (DNS lookup ... Total) with level bar | top left of stage | per-step values from the source | match (values taken after the source count-up) |
| Replay and Pause overlay | top right | top right, Phosphor icons | match |
| Legend request / response / handshake | bottom left | bottom left | match |
| Panel: Step n / N, badge, title, body, callout, What changed | yes | yes (props `label`, `keyIdea`, `note`, `changes`) | match |
| Back / Next with arrows, keyboard hints | yes | yes | match |
| You'll learn ticks (steps 2, 3, 5, 7, 9) | yes | `from: 1, 2, 4, 6, 8` | match |
| Rail: In this lesson, Step n of N, 10 dots, progress line, short labels | yes | yes | match |
| Type | JetBrains Mono everywhere | mono face on the whole lesson | match |
| Colours, radii, borders | cream paper, thick ink borders, green accent | project theme tokens (neutral container); scene canvas #faf3e9 | differs on purpose |
| Stage size | 832 x 619 at 1440 | ratio 832 / 619 from tablet up; scene sits below the HUD, not behind it | small difference: ours leaves the HUD row out of the scene area |
| Course sidebar, search, progress | yes | no | out of scope |

## Checks

- 1440: stage 945 x 703, panel 352 wide, rail 911 x 56 (gallery width 1313).
- 375 (emulated mobile): no horizontal overflow (scrollWidth 375), all buttons at least 44 px, HUD in two columns, rail scrolls.
- Keyboard: ArrowRight moves step 5 to 6, `aria-current="step"` follows.
- Reduced motion (emulated): 0 running animations inside the lesson.
- JSON-LD present, one h1.
- Console: one error from the gallery page (`usePathname` outside Suspense in `/c/[category]/[name]`), not from the component.
- `pnpm exec tsc --noEmit`, `pnpm exec eslint components/walkthroughs src`, `node scripts/build-registry.mjs`: clean.

## Open

- Source camera pan/zoom between steps is replaced by a cross-fade between the per-step scenes.
- Not checked: Space and R keys, controlled mode, forced-colors, a screen reader, 375 px screenshot of every step.
