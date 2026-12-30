# Run from a fresh PowerShell 7 process.
# -Order19 uses larger truncations on the first three faces.
# Use -Sign and -Passive (one-based) for a single face.
param([ValidateSet(-1,0,1)][int]$Sign=0,[ValidateRange(0,4)][int]$Passive=0,[switch]$Order19)
$ErrorActionPreference='Stop'
if (-not $Order19 -and $Passive -eq 1) {throw 'Use -Order19 for the first face'}
$faces=if ($Order19) {1,2,3,4} else {2,3,4}
$files='Ninth.cs','TenthRank.cs','JetLayers.cs','JetTarget.cs','PackedRank.cs','Twelfth.cs','JetDual.cs','DualTransport.cs','DualPairs.cs','ActiveBox.cs','ConicFaces.cs','Faces18.cs'
$source=($files | ForEach-Object {Get-Content -Raw -LiteralPath (Join-Path $PSScriptRoot $_)}) -join [Environment]::NewLine
Add-Type -TypeDefinition $source -CompilerOptions '/unsafe','/optimize'
foreach ($sg in 1,-1) {
    if ($Sign -and $sg -ne $Sign) {continue}
    foreach ($j in $faces) {
        if ($Passive -and $j -ne $Passive) {continue}
        [Ninth]::Verify18($sg, $j-1, $Order19.IsPresent)
        [GC]::Collect()
    }
}
