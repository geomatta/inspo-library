# Cuelume: interaction sounds for the web

- URL: https://cuelume.dev/
- Added: 2026-12-07
- Kind: library, site
- Field: tech, design
- Purpose: usable
- Topic: interaction, a11y
- Tech tags: Web Audio API, sound-synthesis, npm, data-attributes, zero-dependencies
- License: MIT (built by Daniel White; repo `danielwh2/cuelume`)

## What it is

A small JavaScript library that plays UI interaction sounds for taps, typing, select, toggle, open, close and navigate. It makes the 14 sounds live with the Web Audio API, so it ships no audio files. Version 0.2.8 at the time of adding.

## Why it is good

- No audio files to host or load: every sound is synthesised in the browser.
- Reports about 9 kB min+gzip and no dependencies.
- Wiring is declarative: `data-cuelume-*` attributes on elements pick the sound.

## Technique

- Install with `npm install cuelume`.
- Call `bind()` once; it attaches the sounds to elements that carry the `data-cuelume-*` attributes.
- Oscillators and envelopes in Web Audio build each sound at play time.

## When to use it

- Adding audio feedback to buttons, toggles, dialogs and navigation in a product UI.
- As a reference for synthesising short UI sounds without samples.
- Check autoplay rules, a mute control and `prefers-reduced-motion` or user sound settings before use.

## Related

none

## Linked component

none
