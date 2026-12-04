# One Slack intake scan: Claude runs the `inspo` skill command `slack`,
# then this script shows a Windows toast when the run found something or failed.
# Report file written by the run: ~/.claude/inspo/slack-last-run.json
# See docs/PLAN.md (Slack intake) and the skill's references/slack.md.

$ErrorActionPreference = 'Stop'
$inspo = Join-Path $env:USERPROFILE '.claude\inspo'
$last = Join-Path $inspo 'slack-last-run.json'
$library = Split-Path -Parent $PSScriptRoot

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

if (Test-Path $last) { Remove-Item $last }

# Unattended tools: git, gh, node, file work, web fetch, and the three Slack calls the run needs.
$tools = 'Bash(git:*),Bash(gh:*),Bash(node:*),Read,Write,Edit,Glob,Grep,WebFetch,' +
    'mcp__claude_ai_Slack__slack_read_channel,mcp__claude_ai_Slack__slack_read_thread,mcp__claude_ai_Slack__slack_send_message'

Set-Location $library
claude -p 'Use the inspo skill: slack' --allowedTools $tools | Out-Null

if (-not (Test-Path $last)) {
    Show-Toast 'Inspo intake: no report' 'The run ended without a report. Check slack-runs.log.'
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
    Show-Toast 'Inspo intake' (($parts -join ', ') + '. Details in your Slack DM.')
}
