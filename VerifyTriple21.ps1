# Use -Sign to select one list. The quick option skips the rank check.
param([ValidateSet(-1,0,1)][int]$Sign=0,[ValidateRange(1,12)][int]$Threads=4,[switch]$Quick)
$ErrorActionPreference='Stop'
$files='Ninth.cs','TenthRank.cs','JetLayers.cs','JetTarget.cs','PackedRank.cs','Twelfth.cs','JetDual.cs','DualTransport.cs','DualPairs.cs','ActiveBox.cs','ConicFaces.cs','Faces18.cs','Triple20.cs','Triple21.cs'
$source=($files | ForEach-Object {Get-Content -Raw -LiteralPath (Join-Path $PSScriptRoot $_)}) -join [Environment]::NewLine
Add-Type -TypeDefinition $source -CompilerOptions '/unsafe','/optimize'
foreach ($sg in 1,-1) {
    if ($Sign -and $sg -ne $Sign) {continue}
    [Ninth]::TestTriple21($sg,$Threads,$Quick.IsPresent)
    [GC]::Collect()
}
