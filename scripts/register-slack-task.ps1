# Registers the Slack intake in Windows Task Scheduler: weekdays 10:00 and 16:00.
# Run once, after the first manual run was reviewed. Remove with:
#   Unregister-ScheduledTask -TaskName InspoSlackIntake -Confirm:$false

$ErrorActionPreference = 'Stop'
$script = Join-Path $PSScriptRoot 'slack-intake.ps1'
$weekdays = 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'

$action = New-ScheduledTaskAction -Execute 'powershell.exe' `
    -Argument "-NoProfile -ExecutionPolicy Bypass -File `"$script`""
$triggers = @(
    New-ScheduledTaskTrigger -Weekly -DaysOfWeek $weekdays -At '10:00'
    New-ScheduledTaskTrigger -Weekly -DaysOfWeek $weekdays -At '16:00'
)
# StartWhenAvailable: a run missed while the PC was off starts when it is back on.
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -ExecutionTimeLimit (New-TimeSpan -Hours 1)

Register-ScheduledTask -TaskName 'InspoSlackIntake' -Action $action -Trigger $triggers `
    -Settings $settings -Description 'Scan the intake channel and add new links to the inspo library' -Force
