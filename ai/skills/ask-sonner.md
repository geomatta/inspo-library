# ask-sonner

- Kind: skill
- Name: ask-sonner
- Source: https://github.com/emilkowalski/skills
- Author: emilkowalski
- License: MIT
- Added: 2026-12-03
- Install: npx skills@latest add emilkowalski/skills
- Provided by: user
- Invocation: auto
- Area tags: frontend, interaction
- Stack: react, nextjs
- Use when: you set up, style or troubleshoot Sonner, the React toast library (toasts missing, duplicated, unstyled, behind a modal, or ignoring dark mode).
- Pairs with: emil-design-eng

## What it is

A guide skill for Sonner, the React toast library, written by its author.

## What it does

- Explains setup: one Toaster mounted once near the root, toast() called from client code.
- Covers choosing the toast call, promise and loading toasts, updating, dismissing and persisting, styling, theming, icons and positioning.
- Points to a bundled API.md for exact prop names, types and defaults.

## Install

`npx skills@latest add emilkowalski/skills` installs the whole Emil Kowalski skill set (this skill included). In Claude Code it can also be installed as a plugin: `/plugin marketplace add emilkowalski/skills` then `/plugin install emil@emilkowalski` (skills are then namespaced, for example `/emil:ask-sonner`).

## Notes

- Only relevant when the project uses or plans to use Sonner.
- Source path in the repo: `skills/ask-sonner/SKILL.md`. Install command copied from the repo README.
