# Runs the whole Blender side of the web boutique, one step after another, and writes progress to renders\build_web.log.
# Takes about 25 minutes on a laptop CPU (the light bake is most of it). Start it detached:
#   Start-Process powershell -ArgumentList '-NoProfile','-File','scripts\blender\boutique\build_web.ps1' -WindowStyle Hidden
# Steps: bottles, textures, bake, export, probe. Pass -Only bottles,textures to run some of them. -Samples sets the light bake's quality.
param(
  [int]$Samples = 160,
  [string[]]$Only = @('bottles', 'textures', 'bake', 'export', 'probe')
)
$ErrorActionPreference = 'Continue'
$env:TEMP = 'D:\DevCache\temp'
$env:TMP = 'D:\DevCache\temp'
$b = 'D:\Tools\Blender\blender-5.2.5-windows-x64\blender.exe'
Set-Location 'D:\Projects\Zaka_Portfolio'
$d = 'scripts\blender\boutique'
$r = "$d\renders"
$log = "$r\build_web.log"
New-Item -ItemType Directory -Force $r | Out-Null

function Say([string]$msg) { ("[{0}] {1}" -f (Get-Date).ToString('HH:mm:ss'), $msg) | Out-File $log -Append -Encoding ascii }

function Step([string]$name, [string[]]$blenderArgs) {
  if ($Only -notcontains $name) { return }
  $t = Get-Date
  Say "START $name"
  & $b @blenderArgs 2>&1 | Select-String -Pattern '^\[ *[0-9.]+s\]|^static|^lit |^plane|^layout|^bottle|^light|^detail|^skipped|^baked|^   |WARN|Error|Traceback|line \d+' |
    ForEach-Object { $_.Line } | Out-File $log -Append -Encoding ascii
  Say ("DONE {0} in {1} s" -f $name, [int]((Get-Date) - $t).TotalSeconds)
}

Step 'bottles'  @('-b', '-P', "$d\web_bottles.py", '--', '--out', "$r\web_bottles")
Step 'textures' @('-b', '-P', "$d\web_textures.py", '--', '--out', "$r\web_tex")
Step 'bake'     @('-b', '-P', "$d\web_bake.py", '--', '--blend', "$r\web_scene.blend", '--samples', "$Samples", '--floor-step', '0.025', '--wall-step', '0.05')
Step 'export'   @('-b', "$r\web_scene.blend", '-P', "$d\web_export.py", '--', '--out', "$r\web_export")
Step 'probe'    @('-b', '-P', "$d\web_probe.py", '--', '--out', "$r\web_probe.hdr")
Say 'ALL DONE'
