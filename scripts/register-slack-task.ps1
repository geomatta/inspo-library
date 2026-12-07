# Registers the Slack intake in Windows Task Scheduler.
# Runs every 15 minutes on weekdays from 08:00 to 18:00, and once at every logon.
# StartWhenAvailable: a run missed while the PC was off or asleep starts as soon as the PC is back.
# Run once, after the first manual run was reviewed. Remove with:
#   Unregister-ScheduledTask -TaskName InspoSlackIntake -Confirm:$false

$ErrorActionPreference = 'Stop'
$script = Join-Path $PSScriptRoot 'slack-intake.ps1'
$weekdays = 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'

$action = New-ScheduledTaskAction -Execute 'powershell.exe' `
    -Argument "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File `"$script`""

# Weekly trigger with a 15 minute repetition (the repetition is copied from a one-time trigger).
$workday = New-ScheduledTaskTrigger -Weekly -DaysOfWeek $weekdays -At '08:00'
$workday.Repetition = (New-ScheduledTaskTrigger -Once -At '08:00' `
        -RepetitionInterval (New-TimeSpan -Minutes 15) -RepetitionDuration (New-TimeSpan -Hours 10)).Repetition
$logon = New-ScheduledTaskTrigger -AtLogOn -User $env:USERNAME

$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries `
    -MultipleInstances IgnoreNew -ExecutionTimeLimit (New-TimeSpan -Hours 1)

Register-ScheduledTask -TaskName 'InspoSlackIntake' -Action $action -Trigger @($workday, $logon) `
    -Settings $settings -Description 'Scan the intake channel and add new links to the inspo library' -Force
