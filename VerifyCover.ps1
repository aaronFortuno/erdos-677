# Start a fresh 64-bit PowerShell 7.6 process.
[CmdletBinding()]
param(
    [ValidateRange(1,16)]
    [int[]]$Case = (1..16),
    [switch]$Control31,
    [switch]$Scalar
)

$ErrorActionPreference = 'Stop'
$source = Get-Content -LiteralPath (Join-Path $PSScriptRoot 'DiagonalRank.cs') -Raw
$cover = Get-Content -LiteralPath (Join-Path $PSScriptRoot 'CoverRank.cs') -Raw
$alternate = @(6)
$failed = @()
foreach ($prime in @(31,37)) {
    $jobs = @($Case | Where-Object {
        if ($prime -eq 37) { -not $Control31 -and ($_ -in $alternate) }
        else { $Control31 -or ($_ -notin $alternate) }
    })
    if ($jobs.Count -eq 0) { continue }
    $flags = "#define COVER`n"
    if ($prime -eq 37) { $flags += "#define COVER37`n" }
    $unit = $flags + "namespace Certificate$prime {`n" + $source + "`n" + $cover + "`n}"
    Add-Type -TypeDefinition $unit -CompilerOptions '/unsafe', '/optimize'
    $rankType = "Certificate$prime.DiagonalRank" -as [type]
    foreach ($number in $jobs) {
        Write-Output "Cover certificate $number at $prime"
        if (-not $rankType::RunCover($number,$Scalar.IsPresent)) {
            $failed += $number
        }
        [GC]::Collect()
    }
}
if ($failed.Count -gt 0) { throw "Rank not established for cases $failed" }
