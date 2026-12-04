# superpowers-using-superpowers

- Kind: skill
- Name: superpowers:using-superpowers
- Source: https://github.com/obra/superpowers
- Author: Jesse Vincent (obra)
- License: MIT
- Added: 2026-12-03
- Install: /plugin install superpowers@claude-plugins-official
- Provided by: superpowers
- Invocation: auto
- Area tags: workflow, agents
- Stack: any
- Use when: starting any conversation: it establishes how to find and use skills and requires invoking a relevant skill before any response.
- Pairs with: superpowers:brainstorming, superpowers:systematic-debugging

## What it is

The entry skill of the plugin. It makes the agent check for and invoke applicable skills before acting, even before clarifying questions.

## What it does

- Rule: if there is a 1% chance a skill applies, invoke it.
- Process skills first (brainstorming, systematic-debugging), then implementation skills.
- Lists red-flag rationalizations that mean stop and check for a skill.
- Ignored when running as a dispatched subagent.

## Install

Part of the superpowers plugin: one install gives all 15 skills. Use the command above (Anthropic's official marketplace, `anthropics/claude-plugins-official`). The upstream README also offers its own marketplace, then `/plugin install superpowers@superpowers-marketplace`.

## Notes

- Verified from the upstream README (https://github.com/obra/superpowers, Claude Code install section) and the local plugin v7.0.2 (`plugin.json`: license MIT, repository obra/superpowers).
- Adds a skill check before every response.
