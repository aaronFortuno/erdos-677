# Use -Sign and -Passive (one-based) for a single face.
param([ValidateSet(-1,0,1)][int]$Sign=0,[ValidateSet(0,2,3,4)][int]$Passive=0,[ValidateRange(1,12)][int]$Threads=5,[switch]$Quick)
$ErrorActionPreference='Stop'
$files='Ninth.cs','TenthRank.cs','JetLayers.cs','JetTarget.cs','PackedRank.cs','Twelfth.cs','JetDual.cs','DualTransport.cs','DualPairs.cs','ActiveBox.cs','ConicFaces.cs','Faces18.cs','Triple20.cs'
$source=($files | ForEach-Object {Get-Content -Raw -LiteralPath (Join-Path $PSScriptRoot $_)}) -join [Environment]::NewLine
Add-Type -TypeDefinition $source -CompilerOptions '/unsafe','/optimize'
foreach ($sg in 1,-1) {
    if ($Sign -and $sg -ne $Sign) {continue}
    foreach ($j in 2,3,4) {
        if ($Passive -and $j -ne $Passive) {continue}
        [Ninth]::TestTriple20($sg,$j,$Threads,$Quick.IsPresent)
        [GC]::Collect()
    }
}
