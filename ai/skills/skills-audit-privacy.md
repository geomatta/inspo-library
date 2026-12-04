# skills:audit-privacy

- Kind: skill
- Name: skills:audit-privacy
- Part of: skills:audit-all
- Source: https://github.com/madsstoumann/agent-17
- Author: Mads Stoumann
- License: not stated
- Added: 2026-12-03
- Install: claude plugin install skills --marketplace madsstoumann/agent-17
- Provided by: skills
- Invocation: auto
- Area tags: privacy, review
- Stack: any
- Use when: you want a GDPR, ePrivacy or cookie-consent compliance check of a website.
- Pairs with: skills:audit-all, skills:audit-launch

## What it is

A privacy audit skill. It drives headless Chrome as three new visitors (no choice, reject, accept) and reports what the site does. Read-only.

## What it does

- Finds cookies and trackers set before consent and checks that "reject" is honoured
- Checks banner design: reject on the first layer, equal buttons, no pre-ticked boxes
- Checks Google Consent Mode v2, embeds and Google Fonts loaded without consent
- Flags data sent to the US and other third countries
- Checks that the privacy policy and cookie declaration exist and name every cookie

## Install

In Claude Code: `/plugin marketplace add madsstoumann/agent-17`, then `/plugin install skills@agent-17`. The shell command above does the install from the terminal. On claude.ai add the `agent-17` marketplace under Customize > Plugins. The skill runs as `/skills:audit-privacy`, and Claude also picks it up when a task matches.

## Notes

- Verified from the public repo README (github.com/madsstoumann/agent-17, plugin `skills`) and the installed SKILL.md.
- The repo has no LICENSE file and its README states no licence.
- Not for security headers or TLS (audit-launch, audit-infra).
