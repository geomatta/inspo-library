// Cheap read-only check for the Slack intake: no model, one or two Slack API calls.
// Token: env SLACK_BOT_TOKEN, else the file ~/.claude/inspo/slack-bot-token. Never printed.
// Needs the bot scopes channels:history and groups:history (see docs/slack-bot.md).
//
// Usage: node scripts/slack-check.mjs --channel C0123 --after 1796392674.361329 [--threads ts1,ts2]
// Output: one line of JSON, the shape the intake script decides on:
//   {"messages":[{ts,from,hasLink,claudeFooter,state,ageMin}],"threads":[{threadTs,lastBotTs,lastPersonTs}]}
// On failure: prints {"error":"<slack error code>"} and exits 1.

import { readFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { parseArgs } from 'node:util'

const BOT = 'U0CQ59SNGHF'
const FOOTER = /Sent using Claude\s*$/i

const { values: a } = parseArgs({
  options: { channel: { type: 'string' }, after: { type: 'string' }, threads: { type: 'string' } },
})

const fail = (code) => {
  console.log(JSON.stringify({ error: String(code).replace(/[^\w:.-]/g, '_') }))
  process.exit(1)
}

if (!a.channel) fail('channel_missing')
let token = process.env.SLACK_BOT_TOKEN
if (!token) {
  try {
    token = readFileSync(join(homedir(), '.claude', 'inspo', 'slack-bot-token'), 'utf8').trim()
  } catch {
    fail('token_missing')
  }
}

async function call(method, params) {
  const res = await fetch(`https://slack.com/api/${method}?${new URLSearchParams(params)}`, {
    headers: { Authorization: `Bearer ${token}` },
    signal: AbortSignal.timeout(20_000),
  })
  const body = await res.json()
  if (!body.ok) fail(body.error ?? 'slack_error')
  return body
}

const isBot = (m) => m.user === BOT || Boolean(m.bot_id)

try {
  const hist = await call('conversations.history', {
    channel: a.channel,
    oldest: a.after && a.after !== 'none' ? a.after : '0',
    limit: '100',
  })
  const now = Date.now() / 1000
  const messages = []
  for (const m of hist.messages ?? []) {
    const hasLink = /https?:\/\//i.test(m.text ?? '')
    // state of a person's link message: none (no bot reply yet), button (only the "Add to library" button
    // is there, the poster has not answered) or handled (the bot already replied: added, already on the shelf).
    let state = 'none'
    if (hasLink && !isBot(m) && (m.reply_count ?? 0) > 0) {
      const rep = await call('conversations.replies', { channel: a.channel, ts: m.ts, limit: '50' })
      const bots = (rep.messages ?? []).filter((x) => x.ts !== m.ts && isBot(x))
      if (bots.length > 0) state = bots.some((x) => !/Shelve this link/i.test(x.text ?? '')) ? 'handled' : 'button'
    }
    messages.push({
      ts: m.ts,
      from: m.user ?? m.bot_id ?? '',
      hasLink,
      claudeFooter: FOOTER.test((m.text ?? '').trim()),
      state,
      ageMin: Math.floor((now - Number(m.ts)) / 60),
    })
  }

  const threads = []
  for (const threadTs of (a.threads ?? '').split(',').map((t) => t.trim()).filter((t) => t && t !== 'none')) {
    const rep = await call('conversations.replies', { channel: a.channel, ts: threadTs, limit: '200' })
    let lastBotTs = ''
    let lastPersonTs = ''
    for (const m of (rep.messages ?? []).filter((x) => x.ts !== threadTs)) {
      if (isBot(m)) lastBotTs = m.ts > lastBotTs ? m.ts : lastBotTs
      else if (!FOOTER.test((m.text ?? '').trim())) lastPersonTs = m.ts > lastPersonTs ? m.ts : lastPersonTs
    }
    threads.push({ threadTs, lastBotTs, lastPersonTs })
  }
  console.log(JSON.stringify({ messages, threads }))
} catch (e) {
  fail(e?.name === 'TimeoutError' ? 'timeout' : 'request_failed')
}
