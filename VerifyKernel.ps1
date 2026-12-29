# Use a fresh 64-bit PowerShell 7.6 process for each rank.
[CmdletBinding()]
param(
    [ValidateSet('Original', 'Fourth', 'Odd')]
    [string]$Case = 'Original',
    [switch]$Scalar
)

$ErrorActionPreference = 'Stop'
$source = Get-Content -LiteralPath (Join-Path $PSScriptRoot 'DiagonalRank.cs') -Raw
$flags = "#define PROGRESSIONS`n#define KERNEL`n"
$d = 12
if ($Case -ne 'Original') {
    $flags += "#define ODD`n"
    $d = 13
}
if ($Case -eq 'Fourth') { $flags += "#define FOURTH`n" }
Write-Output "Kernel certificate $Case"
Add-Type -TypeDefinition ($flags + $source) -CompilerOptions '/unsafe', '/optimize'
if (-not [DiagonalRank]::Run($d,13,$d,1,$Scalar.IsPresent)) {
    throw 'The requested modular rank was not established.'
}
