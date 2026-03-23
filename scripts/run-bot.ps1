param(
  [Parameter(Mandatory=$false)]
  [ValidateSet("plan","validate","build","run","help")]
  [string]$Mode = "help"
)

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$BotRoot = Resolve-Path (Join-Path $ScriptDir "..")

Set-Location $BotRoot

switch ($Mode) {
  "plan"     { node .\src\index.js plan }
  "validate" { node .\src\index.js validate }
  "build"    { node .\src\index.js build }
  "run"      { node .\src\index.js run }
  default    { node .\src\index.js help }
}
