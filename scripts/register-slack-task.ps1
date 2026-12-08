# Registers the Slack intake in Windows Task Scheduler.
# The task runs scripts/slack-intake-loop.ps1: one intake run, a 2 minute pause, the next run, and so on.
# Triggers: at every logon, and every 15 minutes all day as a watchdog that restarts the loop if it died.
# While the loop runs, the watchdog starts are ignored. StartWhenAvailable: a start missed while the PC
# was off or asleep happens as soon as the PC is back.
# Register it from the intake clone (libraryPath in ~/.claude/inspo/config.json), never from a
# working folder: a run switches its folder to develop. Remove with:
#   Unregister-ScheduledTask -TaskName InspoSlackIntake -Confirm:$false

$ErrorActionPreference = 'Stop'
$script = Join-Path $PSScriptRoot 'slack-intake-loop.ps1'

$action = New-ScheduledTaskAction -Execute 'powershell.exe' `
    -Argument "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File `"$script`"" `
    -WorkingDirectory (Split-Path -Parent $PSScriptRoot)

# Daily trigger with a 15 minute repetition for a full day (copied from a one-time trigger).
$watchdog = New-ScheduledTaskTrigger -Daily -At '00:00'
$watchdog.Repetition = (New-ScheduledTaskTrigger -Once -At '00:00' `
        -RepetitionInterval (New-TimeSpan -Minutes 15) -RepetitionDuration (New-TimeSpan -Days 1)).Repetition
$logon = New-ScheduledTaskTrigger -AtLogOn -User $env:USERNAME

# ExecutionTimeLimit zero = no limit: the loop never ends on its own.
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries `
    -MultipleInstances IgnoreNew -ExecutionTimeLimit ([TimeSpan]::Zero)

Register-ScheduledTask -TaskName 'InspoSlackIntake' -Action $action -Trigger @($watchdog, $logon) `
    -Settings $settings -Description 'Scan the intake channel every 2 minutes and add new links to the inspo library' -Force
