# Run from a fresh PowerShell 7 process.
param([switch]$Second)
$ErrorActionPreference='Stop'
$files='Ninth.cs','TenthRank.cs','JetLayers.cs','JetTarget.cs','PackedRank.cs','Twelfth.cs','JetDual.cs','DualTransport.cs','DualPairs.cs','ActiveBox.cs','ConicFaces.cs'
$source=($files | ForEach-Object {Get-Content -Raw -LiteralPath (Join-Path $PSScriptRoot $_)}) -join [Environment]::NewLine
if ($Second) {
    $source=$source.Replace('const int P=72661, D=343','const int P=82013, D=343').Replace('Omega=18372','Omega=2985')
    if (-not $source.Contains('const int P=82013, D=343') -or -not $source.Contains('Omega=2985')) {throw 'Failed to select second prime'}
}
Add-Type -TypeDefinition $source -CompilerOptions '/unsafe','/optimize'
foreach ($sign in 1,-1) {
    foreach ($i in 1,2,3) { [Ninth]::Probe17($sign,$i) }
    [GC]::Collect()
}
