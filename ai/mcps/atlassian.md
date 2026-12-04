# atlassian

- Kind: mcp
- Name: atlassian
- Source: https://support.atlassian.com/atlassian-rovo-mcp-server/docs/getting-started-with-the-atlassian-remote-mcp-server/
- Author: Atlassian
- License: not stated
- Added: 2026-12-03
- Install: claude mcp add --transport http atlassian https://mcp.atlassian.com/v2/mcp
- Provided by: user
- Invocation: auto
- Transport: http
- Area tags: planning, workflow, documentation
- Stack: jira
- Use when: you need to read, search, create or update Jira work items or Confluence pages from the agent.
- Pairs with: none

## What it is

Atlassian's remote Rovo MCP server at `https://mcp.atlassian.com/v2/mcp`. It connects AI tools to Atlassian Cloud products.

## What it does

- Summarizes and searches Jira, Jira Service Management, Confluence, Bitbucket, Projects and Goals.
- Creates and updates work items and pages.
- Automates repetitive tasks.
- Retrieves Loom recordings of videos and meetings.

## Install

Run the command above, start a session, type `/mcp` and authenticate. Auth is OAuth 2.1; API token authentication is optional.

## Notes

- Site admin requirements and beta status: not stated on the page read. The page only says v2 was recently released.
- v1 usage switches to v2 automatically on March 1, 2027; clients upgrading from v1 may need to clear cached `clientIds` or `.well-known` credentials.
- Actions run with your existing permissions; docs recommend least privilege and reviewing high-impact changes.
- Cost: enriched Teamwork Graph calls (for example `search`, `getTeamworkGraphContext`) consume Rovo credits.
- Gateways can use `https://mcp.atlassian.com/v2/mcp?tools=all` for a paginated flat tool list.
