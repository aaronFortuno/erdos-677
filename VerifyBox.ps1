# Run from a fresh PowerShell 7 process.
param([switch]$Triple16)
$ErrorActionPreference='Stop'
$files='Ninth.cs','TenthRank.cs','JetLayers.cs','JetTarget.cs','PackedRank.cs','Twelfth.cs','JetDual.cs','DualTransport.cs','DualPairs.cs','ActiveBox.cs'
$source=($files | ForEach-Object {Get-Content -Raw -LiteralPath (Join-Path $PSScriptRoot $_)}) -join [Environment]::NewLine
Add-Type -TypeDefinition $source -CompilerOptions '/unsafe','/optimize'
foreach ($sign in 1,-1) {
    [Ninth]::VerifyBox($sign, $Triple16.IsPresent)
    [GC]::Collect()
}
