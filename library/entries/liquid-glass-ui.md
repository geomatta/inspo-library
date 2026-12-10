# Liquid Glass UI

- URL: https://liquidglass.onemorethink.dev/docs
- Added: 2026-12-10
- Kind: library, component
- Field: design, tech
- Purpose: usable, buildable
- Topic: interaction, 3D, motion, a11y
- Tech tags: React, WebGL2, Tailwind, copy-paste, MIT

## What it is
A set of React components drawn in WebGL2 with a liquid-glass look. Each component does one thing and there is no npm package: you copy the files into your project. Components include Button, Action Button, Tabs, Slider, Switch, Checkbox, Select, Dialog, Toast and Date Reel.

## Why it is good
The glass renders in one WebGL2 canvas behind your own DOM elements, so real elements keep text, focus and ARIA. Without WebGL2, or before the first frame, components fall back to plain CSS. Reduced motion stops the springs.

## Technique
- One WebGL2 canvas behind the DOM elements; springs drive the motion; the render loop stops when nothing moves.
- Install: copy `src/components/liquid-glass/` into `components/liquid-glass/`, or use the CLI command from the installation page (not verified here).
- Needs React 19, Tailwind CSS v4 and an `@/` import alias. License MIT (per the page footer).

## When to use it
Glass-style controls on tech or product sites where a WebGL dependency is acceptable. Study the CSS fallback and render-loop stop for performance.

## Related
none

## Linked component
none
