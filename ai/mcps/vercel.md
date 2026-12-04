# vercel

- Kind: mcp
- Name: vercel
- Source: https://vercel.com/docs/agent-resources/vercel-mcp
- Author: Vercel
- License: not stated
- Added: 2026-12-03
- Install: claude mcp add --transport http vercel https://mcp.vercel.com
- Provided by: user
- Invocation: auto
- Transport: http
- Area tags: infrastructure, debugging, backend, research
- Stack: vercel, nextjs
- Use when: you work on a project hosted on Vercel and need to check deployments, read build or runtime logs, manage projects or search the Vercel docs.
- Pairs with: none

## What it is

Vercel's official remote MCP server at `https://mcp.vercel.com`. It uses OAuth and the Streamable HTTP transport and gives AI tools access to your Vercel projects.

## What it does

- Searches and navigates the Vercel documentation.
- Manages projects and deployments.
- Analyzes deployment logs.
- Queries visitors, page views and custom events (Web Analytics).
- Exposes many more tools; the exact list depends on your connection, OAuth grant and team permissions.

## Install

Run the command above, start Claude Code, type `/mcp` and authenticate in the browser. Alternative for all detected clients: `npx -y add-mcp https://mcp.vercel.com -g`.

## Notes

- Authentication: it signs in with whichever Vercel account is logged in when you complete the OAuth flow. Check that account (work vs personal) before approving.
- Security: the connection gives the AI the same access as your Vercel user account. Docs advise human confirmation for changes and warn about prompt injection.
- Cost: available on all plans, subject to Vercel's AI Product Terms. Team admins on Claude Team/Enterprise can set up auto-connect.
- Only supported clients (reviewed by Vercel or using CIMD) can connect; Claude Code is supported.
