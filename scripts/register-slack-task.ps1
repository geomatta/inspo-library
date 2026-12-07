# Registers the Slack intake in Windows Task Scheduler.
# Runs every 15 minutes, all day, every day, and once at every logon.
# StartWhenAvailable: a run missed while the PC was off or asleep starts as soon as the PC is back.
# Register it from the intake clone (libraryPath in ~/.claude/inspo/config.json), never from a
# working folder: a run switches its folder to develop. Remove with:
#   Unregister-ScheduledTask -TaskName InspoSlackIntake -Confirm:$false

$ErrorActionPreference = 'Stop'
$script = Join-Path $PSScriptRoot 'slack-intake.ps1'

$action = New-ScheduledTaskAction -Execute 'powershell.exe' `
    -Argument "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File `"$script`"" `
    -WorkingDirectory (Split-Path -Parent $PSScriptRoot)

# Daily trigger with a 15 minute repetition for a full day (copied from a one-time trigger).
$always = New-ScheduledTaskTrigger -Daily -At '00:00'
$always.Repetition = (New-ScheduledTaskTrigger -Once -At '00:00' `
        -RepetitionInterval (New-TimeSpan -Minutes 15) -RepetitionDuration (New-TimeSpan -Days 1)).Repetition
$logon = New-ScheduledTaskTrigger -AtLogOn -User $env:USERNAME

$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries `
    -MultipleInstances IgnoreNew -ExecutionTimeLimit (New-TimeSpan -Hours 1)

Register-ScheduledTask -TaskName 'InspoSlackIntake' -Action $action -Trigger @($always, $logon) `
    -Settings $settings -Description 'Scan the intake channel and add new links to the inspo library' -Force
