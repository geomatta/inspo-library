# animate-expo

- Kind: skill
- Name: animate-expo
- Source: https://github.com/emilkowalski/skills
- Author: emilkowalski
- License: MIT
- Added: 2026-12-03
- Install: npx skills@latest add emilkowalski/skills
- Provided by: user
- Invocation: auto
- Area tags: motion, animation, mobile, interaction
- Stack: expo, react-native
- Use when: you animate anything in an Expo or React Native app: gestures, sheets, screen transitions, press feedback, haptics, or motion that stutters on device.
- Pairs with: animate, apple-design

## What it is

The React Native and Expo counterpart of `animate`: a construction skill for motion that survives a real device.

## What it does

- Decides: whether to animate, which thread it runs on, which properties, spring or timing, how a gesture hands off, how it degrades.
- Writes the implementation with Reanimated, Gesture Handler, Expo Router and expo-haptics.
- Treats there being no hover and two runtimes (React Native and worklets) as the core constraints.

## Install

`npx skills@latest add emilkowalski/skills` installs the whole Emil Kowalski skill set (this skill included). In Claude Code it can also be installed as a plugin: `/plugin marketplace add emilkowalski/skills` then `/plugin install emil@emilkowalski` (skills are then namespaced, for example `/emil:animate-expo`).

## Notes

- For web animation use `animate`.
- Source path in the repo: `skills/animate-expo/SKILL.md`. Install command copied from the repo README.
