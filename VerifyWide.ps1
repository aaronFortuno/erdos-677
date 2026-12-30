# Run from a fresh PowerShell 7 process.
param([switch]$BlocksOnly)
$ErrorActionPreference='Stop'
$files='Ninth.cs','TenthRank.cs','JetLayers.cs','JetTarget.cs','PackedRank.cs','Twelfth.cs','JetDual.cs','DualTransport.cs','DualPairs.cs','ActiveBox.cs','Wide20.cs','RelaxedRank.cs'
$source=($files | ForEach-Object {Get-Content -Raw -LiteralPath (Join-Path $PSScriptRoot $_)}) -join [Environment]::NewLine
Add-Type -TypeDefinition $source -CompilerOptions '/unsafe','/optimize'
foreach ($sign in 1,-1) {
    [Ninth]::CheckWide($sign)
    if (-not $BlocksOnly) { [Ninth]::CheckRelax($sign,20,20) }
    [GC]::Collect()
}
