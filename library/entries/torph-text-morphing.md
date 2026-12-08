# Torph: dependency-free text morphing

- URL: https://torph.lochie.me/
- Added: 2026-12-08
- Kind: library, site
- Field: tech, design
- Purpose: usable, buildable
- Topic: motion, typography
- Tech tags: React, TypeScript, Vue, Svelte, zero-dependencies, npm
- License: not stated on the page (links to its GitHub repo)

## What it is

A small library that animates text changes so content morphs smoothly in an interface. It ships a `<TextMorph />` component with bindings for React, Vue and Svelte. Version 0.2.0 at the time of adding.

## Why it is good

- No dependencies.
- Keeps text continuous across changes instead of a hard swap.
- One component call; install with `npm i torph`.

## Technique

- Install with `npm i torph` and render `<TextMorph />` with the changing text.
- The page text does not describe the morph method; read the repo for the exact approach.

## When to use it

- Labels, counters or headings that change in place (state labels, tabs, status text).

## Related

none

## Linked component

none
