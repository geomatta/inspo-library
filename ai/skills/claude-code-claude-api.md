# claude-api

- Kind: skill
- Name: claude-api
- Source: https://code.claude.com/docs/en/skills
- Author: Anthropic
- License: proprietary (Anthropic Commercial Terms of Service)
- Added: 2026-12-03
- Install: built into Claude Code
- Provided by: claude-code
- Invocation: auto
- Area tags: backend, agents, documentation
- Stack: any
- Use when: code or a question involves Claude, Anthropic or an SDK, or an LLM task with the provider unstated.
- Pairs with: 

## What it is

A skill built into Claude Code: reference for the Claude API and the Anthropic SDK.

## What it does

Loads Claude API and Managed Agents reference for the project's language: model ids, pricing, parameters, streaming, tool use, MCP, caching, token counting and model migration. Subcommands include migrate, upgrade, prompt-audit, cost-optimize and build-eval.

## Install

Nothing to install. It ships with Claude Code (docs: https://code.claude.com/docs/en/skills).

## Notes

- Documented as a bundled skill. Skipped when another provider (OpenAI, Gemini and so on) is the one being worked on.
- License is that of the Claude Code repo (https://github.com/anthropics/claude-code): all rights reserved by Anthropic PBC, use subject to Anthropic's Commercial Terms of Service.
