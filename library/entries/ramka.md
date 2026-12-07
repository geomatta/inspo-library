# ramka: the lightbox for React

- URL: https://ramka.dev/
- Added: 2026-12-07
- Kind: library, site
- Field: tech, design
- Purpose: usable, buildable
- Topic: interaction, motion, a11y, mobile
- Tech tags: React, View-Transitions, scroll-snap, Next.js, unstyled, shadcn-ui
- License: not stated on the home page (the page links to /license)

## What it is

An unstyled, accessible lightbox component library for React, installed with `pnpm add @ramka/react`. It opens an image from a gallery with a morph transition and supports swipe, zoom and keyboard use.

## Why it is good

- Morph View Transitions from the thumbnail to the full image.
- Slides use native CSS scroll-snap instead of a JavaScript carousel.
- Pinch-zoom, pull-to-dismiss, focus trap, keyboard support and RTL.
- Works with Next.js Image and sits next to shadcn/ui. Reports about 19 KB gzipped for a full gallery.

## Technique

- React components with no styling, so the design stays in the project.
- View Transitions API for the open and close morph.
- CSS scroll-snap for slide changes and touch swipe.

## When to use it

- A gallery or image grid that needs a lightbox with good touch and keyboard behaviour.
- As a reference for a View Transitions based open and close pattern.
- A candidate for a rebuilt lightbox component in this library.

## Related

none

## Linked component

none
