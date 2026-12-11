# One Slack intake scan: Claude runs the `inspo` skill command `slack`,
# then this script shows a Windows toast for every run (also when nothing is new).
# A cheap check runs first (scripts/slack-check.mjs, no model, a few Slack API calls): it decides NEW or NONE.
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

$seenFile = Join-Path $state 'check-seen.json'

function Test-NewWork {
    $script:readyTs = @(); $script:waitingTs = @()
    $config = Get-Content (Join-Path $inspo 'config.json') -Raw | ConvertFrom-Json
    $stateFile = Join-Path $state 'slack-state.json'
    $s = if (Test-Path $stateFile) { Get-Content $stateFile -Raw | ConvertFrom-Json } else { $null }
    $lastTs = if ($s -and $s.lastTs) { [string] $s.lastTs } else { '0' }
    $pending = @(if ($s) { $s.pending })
    # A pending link older than 7 days must be dropped by the full run.
    $old = @($pending | Where-Object { ([datetime]::UtcNow - ([datetime] $_.askedAt).ToUniversalTime()).TotalDays -gt 7 })
    if ($old.Count -gt 0) { return $true }

    $threads = ($pending | ForEach-Object { $_.threadTs }) -join ','
    if (-not $threads) { $threads = 'none' }
    # No model: scripts/slack-check.mjs reads Slack with the bot token (channels:history, groups:history)
    # and reports data (timestamps as JSON); the decision is made here, in code.
    $answer = (node (Join-Path $library 'scripts/slack-check.mjs') --channel $config.slackChannelId --after $lastTs --threads $threads | Out-String).Trim()
    Set-Content $check "$([datetime]::UtcNow.ToString('o')) check: $answer"
    $fails = Join-Path $state 'check-fails.txt'
    $data = $null
    $start = $answer.IndexOf('{'); $end = $answer.LastIndexOf('}')
    if ($start -ge 0 -and $end -gt $start) {
        try { $data = $answer.Substring($start, $end - $start + 1) | ConvertFrom-Json } catch { $data = $null }
    }
    if ($data -and ($data.PSObject.Properties.Name -contains 'messages')) {
        Remove-Item $fails -ErrorAction SilentlyContinue
        # The website endpoint answers a posted link within seconds: a clear link is added, an unclear one gets
        # the "Add to library" button. The run only takes what nobody answered: no bot reply after 5 minutes
        # (the endpoint had its chance), or only the button after 30 minutes (the poster had their chance).
        $human = @($data.messages | Where-Object { $_.hasLink -eq $true -and $_.from -ne 'U0CQ59SNGHF' -and $_.claudeFooter -ne $true })
        $ready = @($human | Where-Object { ($_.state -eq 'none' -and $_.ageMin -ge 5) -or ($_.state -eq 'button' -and $_.ageMin -ge 30) })
        $script:readyTs = @($ready | ForEach-Object { [string] $_.ts })
        $script:waitingTs = @($human | Where-Object { $_.state -ne 'handled' -and ($script:readyTs -notcontains [string] $_.ts) } | ForEach-Object { [string] $_.ts })
        $newLink = $ready.Count -gt 0
        # A person's reply counts when it is newer than the bot's last message AND newer than the
        # last reply a full run already looked at (a reply the run could not use must not start a
        # paid run every 2 minutes).
        $seen = @{}
        if (Test-Path $seenFile) {
            $sj = Get-Content $seenFile -Raw | ConvertFrom-Json
            foreach ($p in $sj.PSObject.Properties) { $seen[$p.Name] = [string] $p.Value }
        }
        $script:checkThreads = @($data.threads)
        $reply = @($data.threads | Where-Object {
                if (-not $_.lastPersonTs) { return $false }
                $floor = [decimal] 0
                if ($_.lastBotTs) { $floor = [decimal] $_.lastBotTs }
                if ($seen.ContainsKey([string] $_.threadTs)) { $floor = [Math]::Max($floor, [decimal] $seen[[string] $_.threadTs]) }
                [decimal] $_.lastPersonTs -gt $floor
            }).Count -gt 0
        return ($newLink -or $reply)
    }
    # An unreadable answer (the check could not read Slack) must not start a paid full run: the loop
    # checks every 2 minutes. Count it, and tell George after 5 in a row (about 10 minutes).
    $n = 1 + [int] (Get-Content $fails -ErrorAction SilentlyContinue)
    Set-Content $fails $n
    if ($n -eq 5) { Show-Toast 'Inspo intake: cannot read Slack' "The check failed $n times in a row. See $check." }
    return $false
    return $false
}

# After a failed full run, wait 30 minutes before the next one, so a broken setup does not
# start a paid run every 2 minutes.
$backoffFile = Join-Path $state 'backoff-until.txt'
function Set-Backoff { Set-Content $backoffFile ([datetime]::UtcNow.AddMinutes(30).ToString('o')) }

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

# Nothing may stop the schedule. Task Scheduler never starts two runs at once, so a lock left
# here is from a run that died: remove it. A run that stopped halfway leaves the clone dirty:
# keep that work in a named stash (never discard it), go back to a clean clone and carry on.
# The next run reads Slack again, so the links are not lost.
Remove-Item (Join-Path $state 'slack.lock') -ErrorAction SilentlyContinue

# Links that still wait (too young, or only the button) must be looked at again on a later check:
# keep lastTs just before the oldest one, so the run cannot move past them.
if ($script:waitingTs.Count -gt 0) {
    try {
        $stateFile = Join-Path $state 'slack-state.json'
        $st = Get-Content $stateFile -Raw | ConvertFrom-Json
        $oldest = ($script:waitingTs | ForEach-Object { [decimal] $_ } | Measure-Object -Minimum).Minimum
        $floor = $oldest - [decimal] 0.000001
        if ($st.lastTs -and [decimal] $st.lastTs -gt $floor) {
            $st.lastTs = $floor.ToString('0.000000')
            $st | ConvertTo-Json -Depth 10 | Set-Content $stateFile -Encoding UTF8
        }
    } catch { }
}
# Push with the gh login (the personal account), never the machine's default git credentials.
git -C $library config --local --replace-all credential.https://github.com.helper '""' | Out-Null
git -C $library config --local --add credential.https://github.com.helper '!gh auth git-credential' | Out-Null

# Commits, pushes and opens the PR for the run's staged entries. Returns the PR URL.
# A commit that is already there (an earlier publish failed) is pushed again, not lost.
function Publish-Intake {
    $ErrorActionPreference = 'Continue'   # git and gh write progress to stderr
    $prFile = Join-Path $state 'pr.json'
    $msgFile = Join-Path $state 'commit-msg.txt'
    if (-not (Test-Path $prFile)) { return '' }
    $pr = Get-Content $prFile -Raw -Encoding UTF8 | ConvertFrom-Json
    $branch = git -C $library branch --show-current
    if ($branch -notlike 'intake/*') { throw "not on an intake branch ($branch)" }
    if (git -C $library diff --cached --name-only) {
        if (-not (Test-Path $msgFile)) { throw 'commit-msg.txt missing' }
        git -C $library commit --quiet -F $msgFile 2>$null
        if ($LASTEXITCODE) { throw 'git commit failed' }
    }
    if (-not (git -C $library rev-list "origin/$($pr.base)..HEAD")) { return '' }
    git -C $library push --quiet -u origin $branch 2>$null
    if ($LASTEXITCODE) { throw 'git push failed' }
    $bodyFile = Join-Path $state 'pr-body.md'
    Set-Content -Encoding utf8 $bodyFile $pr.body
    Push-Location $library
    try {
        $url = (gh pr view $branch --json url -q .url 2>$null | Out-String).Trim()
        if (-not $url) {
            $url = (gh pr create --base $pr.base --head $branch --title $pr.title --body-file $bodyFile 2>$null | Out-String).Trim()
            if ($LASTEXITCODE) { throw 'gh pr create failed' }
        }
        gh pr merge $url --squash --auto 2>$null | Out-Null
    } finally { Pop-Location }
    # Back to the code branch: the next run loads this script and the tools from develop.
    git -C $library checkout --quiet --detach origin/develop 2>$null
    git -C $library branch -D $branch 2>$null | Out-Null
    return $url
}

# Thread replies "Added" go out only when the entry is live on production (main deployed).
# The run lists its added links in added-links.json; once its PR is open they move to
# live-replies.json, and every run (also a quiet one) replies for those that are live.
$site = 'https://inspo-library-seven.vercel.app'
$liveFile = Join-Path $state 'live-replies.json'
$addedFile = Join-Path $state 'added-links.json'

# Reads a JSON file as a flat list of items. Windows PowerShell 5.1 wraps arrays in a
# {value, Count} object when they were written by ConvertTo-Json -InputObject: unwrap it.
function Read-List([string] $path) {
    if (-not (Test-Path $path)) { return @() }
    $j = Get-Content $path -Raw -Encoding UTF8 | ConvertFrom-Json
    if ($null -eq $j) { return @() }
    $items = @()
    foreach ($e in @($j)) {
        if ($e.PSObject.Properties.Name -contains 'value') { $items += @($e.value) } else { $items += $e }
    }
    return @($items | Where-Object { $_.slug })
}

# Writes a list as a plain JSON array, one object per item.
function Write-List([string] $path, $items) {
    $json = '[' + ((@($items) | ForEach-Object { $_ | ConvertTo-Json -Compress -Depth 4 }) -join ',') + ']'
    [IO.File]::WriteAllText($path, $json, (New-Object Text.UTF8Encoding $false))
}

# Windows PowerShell 5.1 cuts a native argument at an inner double quote: escape them.
# Posts as the bot; returns the script's one-line answer ("ok <ts>" or an error code).
function Send-Slack([string] $channel, [string] $text, [string] $thread = '') {
    $safe = $text -replace '"', '\"'
    $argv = @('--channel', $channel, '--text', $safe)
    if ($thread) { $argv += @('--thread', $thread) }
    return (node (Join-Path $library 'scripts/slack-post.mjs') @argv | Out-String).Trim()
}

function Add-LiveReplies {
    if (-not (Test-Path $addedFile)) { return }
    $new = Read-List $addedFile
    $old = Read-List $liveFile
    $all = @($old) + @($new | Where-Object { $s = $_.slug; -not ($old | Where-Object { $_.slug -eq $s }) })
    Write-List $liveFile $all
    Remove-Item $addedFile
}

function Send-LiveReplies {
    $todo = Read-List $liveFile
    if ($todo.Count -eq 0) { return }
    $index = (Invoke-WebRequest -UseBasicParsing "$site/search-index.json?t=$([guid]::NewGuid())").Content
    $config = Get-Content (Join-Path $inspo 'config.json') -Raw | ConvertFrom-Json
    $left = @()
    for ($i = 0; $i -lt $todo.Count; $i++) {
        $a = $todo[$i]
        if (-not $index.Contains('"id":"' + $a.slug + '"')) { $left += $a; continue }
        $text = ":white_check_mark: Added to the library and live: $($a.title). $site/library/$($a.slug)"
        if ($a.rebuild -eq $true) { $text += "`n:hammer_and_wrench: The rebuild of this piece now sits on the restoration list: it is added to the rebuild plan." }
        $out = Send-Slack $config.slackChannelId $text $a.threadTs
        if ($out -notmatch '^ok ') { $left += $a }   # keep it, try again next run
        # Save after every send: a run that is killed halfway must not send the same reply twice.
        Write-List $liveFile (@($left) + @($todo | Select-Object -Skip ($i + 1)))
    }
    Write-List $liveFile $left
}

# A run whose publish failed leaves its commit on an intake branch: publish it now.
if ((git -C $library branch --show-current) -like 'intake/*' -and -not (git -C $library status --porcelain)) {
    try { if (Publish-Intake) { Add-LiveReplies } } catch {
        Show-Toast 'Inspo intake: publish retry failed' "$_. The commit stays on branch $(git -C $library branch --show-current)."
        exit 1
    }
}
if (git -C $library status --porcelain) {
    $stamp = (Get-Date).ToString('yyyy-MM-dd-HHmm')
    git -C $library stash push --include-untracked -m "intake leftover $stamp" | Out-Null
    Show-Toast 'Inspo intake: cleaned up' "Unfinished work from the last run is in git stash 'intake leftover $stamp'."
}
$leftBranch = git -C $library branch --show-current
git -C $library fetch --quiet origin
git -C $library checkout --quiet --detach origin/develop
if ($leftBranch -like 'intake/*') { git -C $library branch -D $leftBranch | Out-Null }

try { Send-LiveReplies } catch { }   # a failed reply never stops the run

if ((Test-Path $backoffFile) -and ([datetime]::UtcNow -lt ([datetime] (Get-Content $backoffFile -Raw)).ToUniversalTime())) {
    exit 0   # backing off after a failed run
}

if (-not (Test-NewWork)) {
    # Quiet run: no toast (the loop checks every 2 minutes).
    exit 0
}

if (Test-Path $last) { Remove-Item $last }

# Unattended tools: git, gh, node, file work, web fetch, and the two Slack read calls.
# No Slack send tool on purpose: every reply and DM goes out as the bot through slack-post.mjs.
$tools = 'Bash(git:*),Bash(gh:*),Bash(node:*),Read,Write,Edit,Glob,Grep,WebFetch,' +
    'mcp__chrome-devtools__new_page,mcp__chrome-devtools__navigate_page,mcp__chrome-devtools__take_snapshot,mcp__chrome-devtools__close_page,mcp__chrome-devtools__list_pages,mcp__chrome-devtools__select_page,mcp__chrome-devtools__wait_for,' +
    'mcp__claude_ai_Slack__slack_read_channel,mcp__claude_ai_Slack__slack_read_thread'
$stateSlash = $state -replace '\\', '/'
$inspoSlash = $inspo -replace '\\', '/'
# The Skill tool can fail in an unattended run, and the files sit in a versioned folder that a
# plugin update renames. The newest installed copy is given to the run by path.
$skillRoot = Join-Path $env:USERPROFILE '.claude\plugins\cache\geostudio\inspo'
$skillDir = Join-Path (Get-ChildItem $skillRoot -Directory | Sort-Object { [version] $_.Name } -Descending | Select-Object -First 1).FullName 'skills\inspo'
$skillSlash = $skillDir -replace '\\', '/'
# Sent on stdin: PowerShell 5.1 cuts a native argument at an inner double quote.
$prompt = @"
Use the inspo skill: slack. This is an unattended run: nobody can approve a prompt, so follow these rules exactly.
If the Skill tool fails, do not stop: Read $skillSlash/SKILL.md and $skillSlash/references/slack.md and follow them. Also Read $skillSlash/references/add.md when slack.md points to it.

Folders (these override the paths in slack.md):
- Read config.json from $inspoSlash. Never write anything under $inspoSlash.
- Write the lock, slack-state.json, slack-runs.log and slack-last-run.json in $stateSlash. Do not delete the lock: the script removes it after the run.
- The library is the current folder. Never use cd; use git -C or paths instead.

Which links to take (this overrides the message reading in slack.md): take only links from the Slack messages with these ts values: $($script:readyTs -join ', '). Every other link message is already handled by the website (it replied in the thread) or is still waiting for its poster: skip it, and write no reply for it. Before you add a link, run gh pr list --state open --search "<url>": when an open pull request already has that link, skip it. A link whose thread only has the "Add to library" button and is on your list waited 30 minutes: categorize and add it when the page is clear, and post the normal picked-up reply. When it is still unclear, post nothing more (the button is already there) and count it as waiting in the owner DM.
Words in Slack: no reply in a thread may mention GitHub, pull requests, branches, the intake, tokens or any detail of how the library is kept. Posters see only the friendly bot lines and the site link. Only the owner DM may name the PR.

Git (overrides step 7 of slack.md): never run git commit, git push, gh pr create or gh pr merge; this script does those after you finish. The library is on origin/develop (detached), which holds the tools. Entries belong on content: first run git fetch origin, then create the branch with git checkout -b intake/<yyyy-mm-dd-hhmm> origin/content. Check library/index.md on that branch for duplicates, write the entries and the index lines, append each build candidate to library/build-queue.md (format at the top of that file), git add them, and then:
- write the commit message with the Write tool to $stateSlash/commit-msg.txt;
- write $stateSlash/pr.json as {"base": "content", "title": "...", "body": "..."}.
Skip both files when nothing was added. A workflow promotes content into develop and main.

Posting: post every thread reply only as the bot, with node scripts/slack-post.mjs (see Posting in slack.md). Never post with the Slack connector. If the bot script fails, do not post; put its error code in the report.

Picked-up reply: as soon as you know a new link is going to be added (the page is read, it is not a duplicate, not suspicious, not unclear), post ONE reply in its thread as the bot: :books: Checked in at the front desk! Our librarian is cataloguing "<title>" and finding it a shelf. Post it before you write the entry. Do not post it for an unclear link (its tag question is the acknowledgement), a duplicate, or a suspicious link. Start a duplicate reply with :book: Already on the shelf. A link finished from the owner's answer gets no picked-up reply. When you already know the link is a build candidate (its "I want to" includes Rebuild), add a second line to the picked-up reply: :hammer_and_wrench: This one is bound for the restoration desk: its rebuild goes on the rebuild plan.

Added links (overrides the Added reply in slack.md): do not post any "Added" reply yourself. The entry is not live yet. Instead write $stateSlash/added-links.json with the Write tool: a JSON array with one object per entry written in this run, {"slug": "<entry slug>", "title": "<entry title>", "threadTs": "<ts of the Slack message that holds the link>", "rebuild": <true when the entry is a build candidate and you appended it to library/build-queue.md, otherwise false>}. This includes a link that was unclear before and finished from the owner's answer in this run (its threadTs is the link message's ts). The script replies in that thread, as the bot, once the entry is live on production.

Owner DM: do not send it yourself. Write its text with the Write tool to $stateSlash/owner-dm.txt: the result (added, skipped, pending, build candidates, errors). Where the PR link belongs, write {PR}; the script fills it in and sends the DM as the bot to the Inspo app chat.
"@

# George's own settings ask before git commit and push, and an unattended run cannot answer,
# so this script, not Claude, commits, pushes, opens the PR and sends the owner DM.
foreach ($name in 'commit-msg.txt', 'pr.json', 'owner-dm.txt', 'added-links.json') {
    Remove-Item (Join-Path $state $name) -ErrorAction SilentlyContinue
}

# The run works on the folder it starts in: always the intake clone, never a working folder.
Set-Location $library
$out = $prompt | claude -p --model sonnet --allowedTools $tools --add-dir $state --add-dir $skillDir | Out-String
Write-ClaudeLog $out
Remove-Item (Join-Path $state 'slack.lock') -ErrorAction SilentlyContinue

$config = Get-Content (Join-Path $inspo 'config.json') -Raw | ConvertFrom-Json
$prUrl = ''
$gitError = ''
try { $prUrl = Publish-Intake; if ($prUrl) { Add-LiveReplies } } catch { $gitError = "$_" }

$dmFile = Join-Path $state 'owner-dm.txt'
if (Test-Path $dmFile) {
    $link = if ($prUrl) { $prUrl } elseif ($gitError) { "no PR ($gitError)" } else { 'no PR' }
    $dm = (Get-Content $dmFile -Raw -Encoding UTF8).Replace('{PR}', $link)
    if ($gitError -and $dm -notmatch [regex]::Escape($gitError)) { $dm += "`nScript error: $gitError" }
    Send-Slack $config.slackOwnerId $dm | Out-Null
}

if ($gitError) {
    Set-Backoff
    Show-Toast 'Inspo intake failed' $gitError
    exit 1
}

if (-not (Test-Path $last)) {
    Set-Backoff
    Show-Toast 'Inspo intake: no report' "The run ended without a report. See $claudeLog."
    exit 1
}

$r = Get-Content $last -Raw | ConvertFrom-Json
if ($r.error) {
    Set-Backoff
    Show-Toast 'Inspo intake failed' ([string] $r.error)
    exit 1
}
Remove-Item $backoffFile -ErrorAction SilentlyContinue
# The run looked at every reply that existed when the check ran: do not start another run for them.
$seenOut = @{}
foreach ($th in @($script:checkThreads)) { if ($th.lastPersonTs) { $seenOut[[string] $th.threadTs] = [string] $th.lastPersonTs } }
($seenOut | ConvertTo-Json -Compress) | Set-Content -Encoding utf8 $seenFile

$parts = @()
if ($r.added -gt 0) { $parts += "$($r.added) added" }
if ($r.skipped -gt 0) { $parts += "$($r.skipped) skipped" }
if ($r.pending -gt 0) { $parts += "$($r.pending) waiting for an answer" }
if (@($r.candidates).Count -gt 0) { $parts += "$(@($r.candidates).Count) to build" }
if ($parts.Count -gt 0) {
    Show-Toast 'Inspo intake' (($parts -join ', ') + '. Details in the Inspo app chat.')
}
