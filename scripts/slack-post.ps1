# Post one message as the Slack bot "Inspo" (chat.postMessage).
# Token file: ~/.claude/inspo/slack-bot-token (one line, starts with xoxb-).
# The token is never printed or logged. Output is one line: "ok <ts>" or the Slack error code.
# Exit code: 0 = posted, 1 = failed (the caller falls back to the Slack connector).
# See docs/slack-bot.md.
#
# Usage:
#   scripts/slack-post.ps1 -Channel C0CP2N79XJB -Text 'hello' [-ThreadTs 1796392674.361329]
#   scripts/slack-post.ps1 -Channel U0372EQ397V -Text 'DM to the owner'

param(
    [Parameter(Mandatory)] [string] $Channel,
    [string] $Text,       # required unless -DeleteTs is given
    [string] $ThreadTs,
    [string] $UpdateTs,   # edit this own message in place (chat.update) instead of posting
    [string] $DeleteTs    # delete this own message (chat.delete)
)

$ErrorActionPreference = 'Stop'
$tokenFile = Join-Path $env:USERPROFILE '.claude\inspo\slack-bot-token'

function Fail([string] $code) {
    Write-Output $code
    exit 1
}

if (-not (Test-Path $tokenFile)) { Fail 'token_file_missing' }
$token = (Get-Content $tokenFile -Raw).Trim()
if (-not $token.StartsWith('xoxb-')) { Fail 'token_file_invalid' }

if (-not $DeleteTs -and -not $Text) { Fail 'text_missing' }
$body = @{ channel = $Channel; text = $Text }
$method = 'chat.postMessage'
if ($DeleteTs) { $method = 'chat.delete'; $body = @{ channel = $Channel; ts = $DeleteTs } }
elseif ($UpdateTs) { $method = 'chat.update'; $body.ts = $UpdateTs }
elseif ($ThreadTs) { $body.thread_ts = $ThreadTs }
$json = $body | ConvertTo-Json -Compress

try {
    $res = Invoke-RestMethod -Uri "https://slack.com/api/$method" -Method Post `
        -Headers @{ Authorization = "Bearer $token" } `
        -ContentType 'application/json; charset=utf-8' `
        -Body ([System.Text.Encoding]::UTF8.GetBytes($json))
} catch {
    Fail 'request_failed'
}

if (-not $res.ok) { Fail ([string] $res.error) }
Write-Output "ok $($res.ts)"
