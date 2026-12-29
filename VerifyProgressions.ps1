# Run in a fresh 64-bit PowerShell 7.6 process.
[CmdletBinding()]
param([switch]$Scalar)

$ErrorActionPreference = 'Stop'
$source = Get-Content -LiteralPath (Join-Path $PSScriptRoot 'DiagonalRank.cs') -Raw
Add-Type -TypeDefinition ("#define PROGRESSIONS`n" + $source) -CompilerOptions '/unsafe', '/optimize'
if (-not [DiagonalRank]::Run(12,13,12,1,$Scalar.IsPresent)) {
    throw 'The requested modular rank was not established.'
}
