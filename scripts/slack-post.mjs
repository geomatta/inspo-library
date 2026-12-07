// Post, edit or delete one message as the Slack bot "Inspo".
// Token: env SLACK_BOT_TOKEN, else the file ~/.claude/inspo/slack-bot-token (starts with xoxb-).
// The token is never printed or logged. Output is one line: "ok <ts>" or the Slack error code.
// Exit code: 0 = done, 1 = failed (the caller falls back to the Slack connector).
// See docs/slack-bot.md.
//
// Usage:
//   node scripts/slack-post.mjs --channel C0123 --text 'hello' [--thread 1796392674.361329]
//   node scripts/slack-post.mjs --channel U0123 --text 'DM to a user'
//   node scripts/slack-post.mjs --channel C0123 --text 'new text' --update <ts>
//   node scripts/slack-post.mjs --channel C0123 --delete <ts>
//   node scripts/slack-post.mjs --channel C0123 --permalink <ts>   (prints "ok <url>")

import { readFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { parseArgs } from 'node:util'

// Output is one line: strip control characters (log injection).
function clean(s) {
  return String(s).replace(/[\u0000-\u001f\u007f]/g, ' ')
}

function fail(code) {
  console.log(clean(code))
  process.exit(1)
}

const { values: a } = parseArgs({
  options: {
    channel: { type: 'string' },
    text: { type: 'string' },
    thread: { type: 'string' },
    update: { type: 'string' },
    delete: { type: 'string' },
    permalink: { type: 'string' },
  },
})

if (!a.channel) fail('channel_missing')
if (!a.delete && !a.permalink && !a.text) fail('text_missing')

let token = process.env.SLACK_BOT_TOKEN
if (!token) {
  try {
    token = readFileSync(join(homedir(), '.claude', 'inspo', 'slack-bot-token'), 'utf8')
  } catch {
    fail('token_missing')
  }
}
token = token.trim()
if (!token.startsWith('xoxb-')) fail('token_invalid')

let method = 'chat.postMessage'
let httpGet = false
let body = { channel: a.channel, text: a.text }
if (a.permalink) {
  method = 'chat.getPermalink?channel=' + encodeURIComponent(a.channel) + '&message_ts=' + encodeURIComponent(a.permalink)
  httpGet = true
} else if (a.delete) {
  method = 'chat.delete'
  body = { channel: a.channel, ts: a.delete }
} else if (a.update) {
  method = 'chat.update'
  body.ts = a.update
} else if (a.thread) {
  body.thread_ts = a.thread
}

let res
try {
  const r = await fetch(`https://slack.com/api/${method}`, {
    method: httpGet ? 'GET' : 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json; charset=utf-8',
    },
    body: httpGet ? undefined : JSON.stringify(body),
  })
  res = await r.json()
} catch {
  fail('request_failed')
}

if (!res.ok) fail(String(res.error))
console.log(clean(a.permalink ? `ok ${res.permalink}` : `ok ${res.ts}`))
