# Creating a Menu Image Animation on Hover (Codrops)

- URL: https://tympanus.net/codrops/2020/07/01/creating-a-menu-image-animation-on-hover/
- Added: 2026-12-09
- Kind: article
- Field: design, tech
- Purpose: knowledge, buildable
- Topic: motion, interaction, navigation
- Tech tags: JavaScript, GSAP

## What it is

A Codrops tutorial by Manoela Ilic: hovering a menu item reveals an image that follows the mouse.

## Why it is good

Found while looking for animation and composer inspiration (2026-12-09).

## Technique

Read in full. The image wrapper slides in from the side to x 0% over 0.2 s (Sine.easeOut) while the inner image slides the other way. On mouse move the reveal element is translated, rotated up to 60 degrees and brightened, smoothed each frame with a lerp of 0.08. On load the menu text rises with GSAP (1.2 s, Expo.easeOut, 0.06 s per item).

## When to use it

Menus on portfolio and agency pages where a hover should show a preview.

## Related

none
