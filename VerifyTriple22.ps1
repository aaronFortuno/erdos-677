# One configuration per run. -Quick creates the circuit and samples panels only.
param([ValidateSet(-1,1)][int]$Sign=1,[ValidateRange(2,4)][int]$Passive=2,[ValidateRange(1,3)][int]$Threads=3,[ValidateRange(24,26)][int]$Start=24,[switch]$Quick)
$ErrorActionPreference='Stop'
$files='Ninth.cs','TenthRank.cs','JetLayers.cs','JetTarget.cs','PackedRank.cs','Twelfth.cs','JetDual.cs','DualTransport.cs','DualPairs.cs','ActiveBox.cs','ConicFaces.cs','Faces18.cs','Triple22.cs'
$source=($files | ForEach-Object {Get-Content -Raw -LiteralPath (Join-Path $PSScriptRoot $_)}) -join [Environment]::NewLine
Add-Type -TypeDefinition $source -CompilerOptions '/unsafe','/optimize'
[Ninth]::TestTriple22($Sign,$Passive,$Threads,$Start,$Quick.IsPresent)
