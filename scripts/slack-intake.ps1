# One Slack intake scan: Claude runs the `inspo` skill command `slack`,
# then this script shows a Windows toast for every run (also when nothing is new).
# A cheap check (Haiku, a few thousand tokens) runs first: it answers NEW or NONE.
# Only NEW (or any unclear answer) starts the full run. See docs/PLAN.md (Slack intake)
# and the skill's references/slack.md.
#
# Folders:
# - ~/.claude/inspo: config.json and the bot token. Read only for the run.
# - %LOCALAPPDATA%\inspo: everything the run writes (lock, state, logs, report, commit message).
#   Claude Code refuses writes under ~/.claude in an unattended run, so state cannot live there.

$ErrorActionPreference = 'Stop'
$inspo = Join-Path $env:USERPROFILE '.claude\inspo'
$state = Join-Path $env:LOCALAPPDATA 'inspo'
New-Item -ItemType Directory -Force $state | Out-Null
# One-time move of the state that used to live in ~/.claude/inspo.
foreach ($name in 'slack-state.json', 'slack-runs.log') {
    $old = Join-Path $inspo $name
    $new = Join-Path $state $name
    if ((Test-Path $old) -and -not (Test-Path $new)) { Copy-Item $old $new }
}
$last = Join-Path $state 'slack-last-run.json'
$check = Join-Path $state 'slack-last-check.txt'
$claudeLog = Join-Path $state 'slack-claude.log'
$library = Split-Path -Parent $PSScriptRoot

# Keeps the full run's output, so a run that stops halfway leaves a trace. Last 2000 lines only.
function Write-ClaudeLog([string] $text) {
    Add-Content $claudeLog "=== $([datetime]::UtcNow.ToString('o')) full run`n$text"
    $lines = Get-Content $claudeLog
    if ($lines.Count -gt 2000) { $lines | Select-Object -Last 2000 | Set-Content $claudeLog }
}

function Test-NewWork {
    $config = Get-Content (Join-Path $inspo 'config.json') -Raw | ConvertFrom-Json
    $stateFile = Join-Path $state 'slack-state.json'
    $s = if (Test-Path $stateFile) { Get-Content $stateFile -Raw | ConvertFrom-Json } else { $null }
    $lastTs = if ($s -and $s.lastTs) { [string] $s.lastTs } else { '0' }
    $pending = @(if ($s) { $s.pending })
    # A pending link older than 7 days must be dropped by the full run.
    $old = @($pending | Where-Object { ([datetime]::UtcNow - ([datetime] $_.askedAt).ToUniversalTime()).TotalDays -gt 7 })
    if ($old.Count -gt 0) { return $true }

    $threads = ($pending | ForEach-Object { $_.threadTs }) -join ', '
    if (-not $threads) { $threads = 'none' }
    $prompt = "Read-only check, change nothing. Slack channel $($config.slackChannelId). " +
        "1) Read channel messages newer than ts $lastTs. Count those that contain an http(s) link and are not from the bot user U0CQ59SNGHF and do not end with 'Sent using Claude'. " +
        "2) For each pending thread ts ($threads), read the thread and count replies from people (not the bot U0CQ59SNGHF, not 'Sent using Claude') that were posted after the bot's last message in that thread. " +
        "Answer with exactly one word: NEW if any new link or any person's reply exists, otherwise NONE."
    $tools = 'mcp__claude_ai_Slack__slack_read_channel,mcp__claude_ai_Slack__slack_read_thread'
    $answer = ($prompt | claude -p --model haiku --allowedTools $tools | Out-String).Trim()
    Set-Content $check "$([datetime]::UtcNow.ToString('o')) check: $answer"
    # Fail safe: anything except a clear NONE starts the full run.
    return ($answer -notmatch '^\W*NONE\W*$')
}

function Show-Toast([string] $title, [string] $text) {
    [Windows.UI.Notifications.ToastNotificationManager, Windows.UI.Notifications, ContentType = WindowsRuntime] | Out-Null
    [Windows.Data.Xml.Dom.XmlDocument, Windows.Data.Xml.Dom.XmlDocument, ContentType = WindowsRuntime] | Out-Null
    $xml = [Windows.UI.Notifications.ToastNotificationManager]::GetTemplateContent([Windows.UI.Notifications.ToastTemplateType]::ToastText02)
    $nodes = $xml.GetElementsByTagName('text')
    $nodes.Item(0).AppendChild($xml.CreateTextNode($title)) | Out-Null
    $nodes.Item(1).AppendChild($xml.CreateTextNode($text)) | Out-Null
    $toast = [Windows.UI.Notifications.ToastNotification]::new($xml)
    $app = '{1AC14E77-02E7-4E5D-B744-2EB1AE5198B7}\WindowsPowerShell\v1.0\powershell.exe'
    [Windows.UI.Notifications.ToastNotificationManager]::CreateToastNotifier($app).Show($toast)
}

# A run that stopped halfway leaves the clone dirty. Never discard that work on its own: tell George.
if (git -C $library status --porcelain) {
    Show-Toast 'Inspo intake stuck' 'The intake clone has unfinished changes. Ask Claude to check it.'
    exit 1
}

if (-not (Test-NewWork)) {
    # Quiet run: still show that the check ran.
    Show-Toast 'Inspo intake: nothing new' "Checked Slack at $((Get-Date).ToString('HH:mm'))."
    exit 0
}

if (Test-Path $last) { Remove-Item $last }

# Unattended tools: git, gh, node, file work, web fetch, and the two Slack read calls.
# No Slack send tool on purpose: every reply and DM goes out as the bot through slack-post.mjs.
$tools = 'Bash(git:*),Bash(gh:*),Bash(node:*),Read,Write,Edit,Glob,Grep,WebFetch,' +
    'mcp__claude_ai_Slack__slack_read_channel,mcp__claude_ai_Slack__slack_read_thread'
$stateSlash = $state -replace '\\', '/'
$inspoSlash = $inspo -replace '\\', '/'
# Sent on stdin: PowerShell 5.1 cuts a native argument at an inner double quote.
$prompt = @"
Use the inspo skill: slack. This is an unattended run: nobody can approve a prompt, so follow these rules exactly.

Folders (these override the paths in slack.md):
- Read config.json from $inspoSlash. Never write anything under $inspoSlash.
- Write the lock, slack-state.json, slack-runs.log and slack-last-run.json in $stateSlash.
- The library is the current folder. Never use cd; use git -C or paths instead.

Branches (these override slack.md): fetch origin, create intake/<date>-<time> from origin/content (not develop), open the PR to content, and enable auto-merge on it. A workflow promotes content into develop and main. Append each build candidate to library/build-queue.md in the same PR (format at the top of that file).

Commits: write the commit message with the Write tool to $stateSlash/commit-msg.txt, then run git commit -F with that file. Never put a message with angle brackets on the command line.

Posting: post every reply and the owner DM only as the bot, with node scripts/slack-post.mjs (see Posting in slack.md). The owner DM goes to the owner's user id, which is the Inspo app chat. Never post with the Slack connector. If the bot script fails, do not post; put its error code in the report.

Always send the owner DM at the end of a full run with the result (added, skipped, pending, build candidates, PR link, errors).
"@
$out = $prompt | claude -p --model sonnet --allowedTools $tools --add-dir $state | Out-String
Write-ClaudeLog $out

if (-not (Test-Path $last)) {
    Show-Toast 'Inspo intake: no report' "The run ended without a report. See $claudeLog."
    exit 1
}

$r = Get-Content $last -Raw | ConvertFrom-Json
if ($r.error) {
    Show-Toast 'Inspo intake failed' ([string] $r.error)
    exit 1
}

$parts = @()
if ($r.added -gt 0) { $parts += "$($r.added) added" }
if ($r.skipped -gt 0) { $parts += "$($r.skipped) skipped" }
if ($r.pending -gt 0) { $parts += "$($r.pending) waiting for an answer" }
if (@($r.candidates).Count -gt 0) { $parts += "$(@($r.candidates).Count) to build" }
if ($parts.Count -gt 0) {
    Show-Toast 'Inspo intake' (($parts -join ', ') + '. Details in the Inspo app chat.')
} else {
    Show-Toast 'Inspo intake: nothing new' "Checked Slack at $((Get-Date).ToString('HH:mm'))."
}
