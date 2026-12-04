# Ian Silber

- URL: https://iansilber.com/
- Added: 2026-12-03
- Kind: site, demo
- Field: design
- Purpose: inspiration
- Topic: interaction, art-direction, typography
- Tech tags: canvas, text-on-a-circle
- License: not stated

## What it is

A one-page personal site. Flat cyan background, the bio set as text running around a circle ("Ian Silber currently leads design at OpenAI. Previously, he was at Global Illumination, Artifact, Instagram, and more."), and a small puck game: score, 15-second timer, goal counter, goal-size and puck-friction settings, a leaderboard signed with initials, and "tap anywhere for sound". Two canvases, no external script file. Read in the Chrome DevTools browser; the code was not read.

## Why it is good

- The whole site is one idea: a playful object that is also the bio.
- Minimal palette, no navigation, instant to understand.
- Leaderboard with initials adds return visits without accounts.

## Technique

- Circular text and the game drawn on canvas.
- The accessibility tree exposes only a live region (timer, score) and one image whose alt text is the bio, so the text is not real DOM text.

## When to use it

- Reference for a single-gesture personal site and for text on a circular path.
- Not an SEO pattern: the bio is not in the DOM as text.

## Related

- [maad-maxxing](maad-maxxing.md): another game-as-site reference.

## Linked component

- None. The game part is not a component candidate.
