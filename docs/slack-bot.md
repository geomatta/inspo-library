# Slack bot "Inspo": plan for after the install is approved

Status (2026-12-04): the app exists in the AKQA workspace (app ID `A0CPGHZBFCN`, bot user "Inspo", scopes `chat:write` and `im:write`). It is not installed: installing needs a workspace admin. Until then the Slack intake (see `docs/PLAN.md`, "Slack intake") replies and sends the owner DM through the Slack connector, under George's own account. Nothing in the intake depends on the bot.

Why the bot: replies to posters and the owner DM come from a separate "Inspo" identity, and a bot DM gives a real notification (a self-DM does not).

## Waiting for

1. A workspace admin approves the install. George clicks "Request to Workspace Install" on the app's Install App page, or asks an admin directly.
2. Someone invites "Inspo" to the private channel `#den-knowledge-share` (`/invite @Inspo` in the channel).

## Steps after approval

1. **Token.** George copies the "Bot User OAuth Token" (starts `xoxb-`) from the app's OAuth & Permissions page into the local file `~/.claude/inspo/slack-bot-token`. The token is never printed, never logged and never goes in the repo.
2. **Helper script.** Add `scripts/slack-post.mjs` (Node, so it also runs in the cloud) with `--channel`, `--text` and optional `--thread`, `--update`, `--delete`. It reads the token from env `SLACK_BOT_TOKEN` or the token file and calls `chat.postMessage`, then prints only `ok` or the Slack error code. The run calls this script, so the token never enters Claude's context.
3. **Owner DM.** Post to the owner's user id with the same script. The app's Messages tab is already enabled in the manifest; add `conversations.open` first if Slack answers `channel_not_found`.
4. **Skill reference.** In the skill's `references/slack.md`, steps 5 (unclear-link thread replies) and 9 (the DM) call the helper script when `~/.claude/inspo/slack-bot-token` exists, and use the connector's `slack_send_message` otherwise. This keeps the fallback. Reading the channel and threads stays on the connector. Ship the change as a PR to the `geostudio` repo and bump the plugin version.
5. **Allowed tools.** In `scripts/slack-intake.ps1`, add the helper script to `--allowedTools` as a narrow `Bash(...)` pattern. Drop `slack_send_message` from the list only after the bot has run cleanly for a week.
6. **Thread answers.** A reply posted by the bot is skipped when reading answers (match the bot's user id, stored in `~/.claude/inspo/config.json` as `slackBotId`), like the "Sent using Claude" footer rule today.
7. **Icon.** Optional: upload an icon on the app's Basic Information page.

## Test, in this order

1. Post "test" as the bot into the owner DM. The owner sees a notification.
2. Post a thread reply as the bot under a test message in the channel. An error `not_in_channel` means the bot was not invited.
3. Run a full manual intake on a new test link and check the PR, the DM and the toast.
4. Post an unclear test link and check the thread questions, then answer in the thread and check the next run writes the entry.

## Failure and rollback

- Token missing, invalid or revoked (`invalid_auth`, `token_revoked`): the helper prints the error, the run falls back to the connector, and the next DM mentions that the bot is down.
- To remove the bot: delete the token file. The fallback takes over at once. Deleting the app in Slack is optional.

## Open points to ask the admin

- Whether apps may be installed at all in this workspace, and who approves.
- Whether the app can stay private to the workspace (it is not for the Marketplace).
