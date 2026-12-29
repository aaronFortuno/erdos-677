# Run each case in a fresh 64-bit PowerShell 7.6 process.
[CmdletBinding()]
param(
    [ValidateSet('I','II')]
    [string]$Group = 'I',
    [switch]$Scalar
)

$ErrorActionPreference = 'Stop'
$source = Get-Content -LiteralPath (Join-Path $PSScriptRoot 'DiagonalRank.cs') -Raw
$flags = "#define PROGRESSIONS`n#define KERNEL`n#define ODD`n#define SHIFT`n"
if ($Group -eq 'II') { $flags += "#define FOURTH`n" }
Write-Output "Shifted basis certificate, group $Group"
Add-Type -TypeDefinition ($flags + $source) -CompilerOptions '/unsafe', '/optimize'
if (-not [DiagonalRank]::Run(13,13,13,1,$Scalar.IsPresent)) {
    throw 'The requested modular rank was not established.'
}
