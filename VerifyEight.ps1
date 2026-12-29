# Use a fresh 64-bit PowerShell 7.6 process.
[CmdletBinding()]
param(
    [ValidateRange(1,21)]
    [int[]]$Case = (1..21),
    [ValidateSet('Auto','31','37')]
    [string]$PrimeMode = 'Auto',
    [switch]$Scalar
)

$ErrorActionPreference = 'Stop'
$source = Get-Content -LiteralPath (Join-Path $PSScriptRoot 'DiagonalRank.cs') -Raw
$cover = Get-Content -LiteralPath (Join-Path $PSScriptRoot 'CoverRank.cs') -Raw
$generator = Join-Path $PSScriptRoot 'eight-samples.mjs'
$retry = @()
$primes = if ($PrimeMode -eq 'Auto') { 31,37 } else { [int]$PrimeMode }
$pass = 0
foreach ($prime in $primes) {
    $pass++
    if ($pass -eq 1) { $pending = @($Case) } else { $pending = @($retry) }
    if ($pending.Count -eq 0) { continue }
    $json = & node $generator $prime @pending
    if ($LASTEXITCODE -ne 0) { throw 'Independent row computation failed' }
    $jobs = @($json | ConvertFrom-Json)
    if ($jobs.Count -ne $pending.Count) { throw 'Unexpected case count' }
    $flags = "#define COVER`n"
    if ($prime -eq 37) { $flags += "#define COVER37`n" }
    $unit = $flags + "namespace Certificate$pass {`n" + $source + "`n" + $cover + "`n}"
    Add-Type -TypeDefinition $unit -CompilerOptions '/unsafe', '/optimize'
    $rankType = "Certificate$pass.DiagonalRank" -as [type]
    $failed = @()
    for ($i=0; $i -lt $jobs.Count; $i++) {
        $job = $jobs[$i]
        $number = [int]$job.number
        if ($number -ne $pending[$i]) { throw 'Mismatched case order' }
        Write-Output "Additional case $number ($($job.labels)) at $prime"
        if (-not $rankType::RunAdditional([int[]]$job.data,[int[]]$job.sums,$Scalar.IsPresent,($number -le 7))) {
            $failed += $number
        }
        [GC]::Collect()
    }
    $retry = @($failed)
}
if ($retry.Count -gt 0) { throw "Rank not established for cases $retry" }
Write-Output "Full rank for $($Case.Count) requested matrices."
