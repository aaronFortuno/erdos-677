# Run from a fresh PowerShell 7 process.
param([ValidateSet(-1,0,1)][int]$Sign=0,[switch]$ShellsOnly,[switch]$ProjectionOnly)
$ErrorActionPreference='Stop'
if ($ShellsOnly -and $ProjectionOnly) {throw 'Use at most one shortcut'}
$files='Ninth.cs','TenthRank.cs','JetLayers.cs','JetTarget.cs','PackedRank.cs','Twelfth.cs','JetDual.cs','DualTransport.cs','DualPairs.cs','ActiveBox.cs','Fronts20.cs'
$source=($files | ForEach-Object {Get-Content -Raw -LiteralPath (Join-Path $PSScriptRoot $_)}) -join [Environment]::NewLine
Add-Type -TypeDefinition $source -CompilerOptions '/unsafe','/optimize'
foreach ($sg in 1,-1) {
    if ($Sign -and $sg -ne $Sign) {continue}
    [Ninth]::CheckFronts($sg, (-not $ShellsOnly), (-not $ProjectionOnly))
    [GC]::Collect()
}
