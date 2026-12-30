# Run from a fresh PowerShell 7 process.
param([ValidateSet(-1,0,1)][int]$Sign=0,[switch]$PairsOnly,[switch]$ProjectionOnly)
$ErrorActionPreference='Stop'
if ($PairsOnly -and $ProjectionOnly) {throw 'Use at most one shortcut'}
$files='Ninth.cs','TenthRank.cs','JetLayers.cs','JetTarget.cs','PackedRank.cs','Twelfth.cs','JetDual.cs','DualTransport.cs','DualPairs.cs','ActiveBox.cs','ConicFaces.cs','Faces18.cs','Apex19.cs','RelaxedRank.cs'
$source=($files | ForEach-Object {Get-Content -Raw -LiteralPath (Join-Path $PSScriptRoot $_)}) -join [Environment]::NewLine
Add-Type -TypeDefinition $source -CompilerOptions '/unsafe','/optimize'
foreach ($sg in 1,-1) {
    if ($Sign -and $sg -ne $Sign) {continue}
    if (-not $ProjectionOnly) { [Ninth]::VerifyApex($sg, $PairsOnly.IsPresent) }
    [GC]::Collect()
    if (-not $PairsOnly) { [Ninth]::CheckApexLayers($sg) }
    [GC]::Collect()
}
