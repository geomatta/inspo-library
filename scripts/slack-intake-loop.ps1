# Runs the Slack intake again 2 minutes after the last run ended, for as long as the PC is on.
# One run is scripts/slack-intake.ps1 (cheap check first, full run only for new links).
# A run that hangs is killed after 20 minutes; the next run cleans up what it left behind.
# The scheduled task starts this loop at logon and every 15 minutes as a watchdog: while the
# loop is running, the extra starts are ignored (MultipleInstances IgnoreNew).

$ErrorActionPreference = 'Continue'
$library = Split-Path -Parent $PSScriptRoot
$run = Join-Path $PSScriptRoot 'slack-intake.ps1'
$argLine = "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File `"$run`""

while ($true) {
    try {
        $p = Start-Process powershell.exe -ArgumentList $argLine -WorkingDirectory $library -WindowStyle Hidden -PassThru
        if (-not $p.WaitForExit(20 * 60 * 1000)) { cmd /c "taskkill /PID $($p.Id) /T /F >nul 2>&1" }
    } catch { }
    Start-Sleep -Seconds 120
}
