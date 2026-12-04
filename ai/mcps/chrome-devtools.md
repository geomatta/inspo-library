# chrome-devtools

- Kind: mcp
- Name: chrome-devtools
- Source: https://github.com/ChromeDevTools/chrome-devtools-mcp
- Author: ChromeDevTools (GitHub organization)
- License: Apache-2.0
- Added: 2026-12-03
- Install: claude mcp add chrome-devtools --scope user npx chrome-devtools-mcp@latest
- Provided by: user
- Invocation: auto
- Transport: stdio
- Area tags: browser, debugging, performance, a11y
- Stack: any
- Use when: you need to debug a page in a real browser: inspect console and network, take screenshots, record a performance trace or drive the UI.
- Pairs with: none

## What it is

An MCP server that lets an AI agent control and inspect a live Chrome browser using Chrome DevTools and Puppeteer.

## What it does

- Records performance traces and extracts performance insights.
- Lists network requests and console messages (with source-mapped stack traces).
- Takes screenshots.
- Automates browser actions (navigate, click, fill) via Puppeteer and waits for results.
- Bundles skills for accessibility audits, LCP optimization and memory leak detection.
- A `--slim` flag exposes a reduced tool set.

## Install

Prerequisites: current LTS Node.js, npm, and current stable Chrome (Google Chrome and Chrome for Testing are the officially supported browsers). Run the command above, then restart Claude Code. No login needed.

## Notes

- Transport is `stdio` because the documented config launches a local process (`npx -y chrome-devtools-mcp@latest`); the README does not name the transport.
- Security: the README warns the server exposes browser content to the MCP client, which can inspect or modify any data in the browser. Avoid sensitive pages and logins.
- Usage statistics are on by default; disable with `--no-usage-statistics` or `CHROME_DEVTOOLS_MCP_NO_USAGE_STATISTICS`. Performance tools may send trace URLs to the Google CrUX API; disable with `--no-performance-crux`. Update check can be disabled with `CHROME_DEVTOOLS_MCP_NO_UPDATE_CHECKS`.
- Cost: free; pricing not stated beyond the license.
