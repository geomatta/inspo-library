# Runs the Slack intake again 2 minutes after the last run ended, for as long as the PC is on.
# One run is scripts/slack-intake.ps1 (cheap check first, full run only for new links).
# A run that hangs is killed after 20 minutes; the next run cleans up what it left behind.
# The scheduled task starts this loop at logon and every 15 minutes as a watchdog: while the
# loop is running, the extra starts are ignored (MultipleInstances IgnoreNew).

# The task's PATH can hold an old Node (the nvm link may point at 16). This repo needs Node 24:
# put the newest installed 24.x first for this process and its children only. Other repos keep their Node.
$nodeMajor = 0
try { $nodeMajor = [int](((& node -v) -replace '^v(\d+)\..*$', '$1')) } catch { }
if ($nodeMajor -ne 24) {
    $nvmRoot = Join-Path $env:APPDATA 'nvm'
    $node24 = Get-ChildItem $nvmRoot -Directory -Filter 'v24.*' -ErrorAction SilentlyContinue |
        Sort-Object { [version] $_.Name.TrimStart('v') } -Descending | Select-Object -First 1
    if ($node24) { $env:Path = "$($node24.FullName);$env:Path" }
}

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
