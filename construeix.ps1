# Munta els HTML a partir de src\ i els deixa a dist\
#   dist\index.html + una pàgina per eina  -> la web completa
#   dist\eines\*.html                      -> cada eina per separat (Moodle)
#   dist\Representacio_lineal_tot_en_un.html -> tot en un sol fitxer
#   dist\Representacio_lineal.zip          -> la web comprimida
# Ús:  powershell -ExecutionPolicy Bypass -File construeix.ps1
$ErrorActionPreference = 'Stop'
$arrel = $PSScriptRoot; $src = Join-Path $arrel 'src'; $dist = Join-Path $arrel 'dist'
$U = New-Object Text.UTF8Encoding $false

# config.local.json (no es puja al repositori) té prioritat sobre config.json
$fc = Join-Path $arrel 'config.local.json'; if (-not (Test-Path $fc)) { $fc = Join-Path $arrel 'config.json' }
$conf = [IO.File]::ReadAllText($fc, $U) | ConvertFrom-Json

function Read-Src([string]$rel) { [IO.File]::ReadAllText((Join-Path $src $rel), $U).Replace("`r`n", "`n") }
function Get-SvgUri([string]$s) { 'data:image/svg+xml,' + [Uri]::EscapeDataString($s).Replace('%27', "'").Replace('%28', '(').Replace('%29', ')').Replace('%2A', '*').Replace('%21', '!') }
$mime = @{ '.svg' = 'image/svg+xml'; '.jpg' = 'image/jpeg'; '.png' = 'image/png' }

# {{@text f}} text tal qual · {{@dict f}} diccionari compactat · {{@svg f}} i {{@b64 f}} imatge incrustada · {{@conf clau}} valor de configuració
function Expand-Src([string]$t, [string]$app) {
  $t = $t.Replace('{{app}}', $app)
  $o = New-Object Text.StringBuilder; $p = 0
  foreach ($m in [regex]::Matches($t, '\{\{@(\w+) ([^}]+)\}\}')) {
    [void]$o.Append($t, $p, $m.Index - $p); $p = $m.Index + $m.Length; $a = $m.Groups[2].Value
    $v = switch ($m.Groups[1].Value) {
      'text' { Expand-Src (Read-Src $a) $app }
      'dict' { (Read-Src $a).Replace("`n", '') }
      'svg' { Get-SvgUri (Read-Src $a) }
      'b64' { 'data:' + $mime[[IO.Path]::GetExtension($a)] + ';base64,' + [Convert]::ToBase64String([IO.File]::ReadAllBytes((Join-Path $src $a))) }
      'conf' { [string]$conf.$a }
      default { throw "ordre desconeguda: $($m.Value)" }
    }
    [void]$o.Append($v)
  }
  [void]$o.Append($t, $p, $t.Length - $p); $o.ToString()
}
function Swap-One([string]$t, [string]$a, [string]$b, [string]$que) {
  $i = $t.IndexOf($a, [StringComparison]::Ordinal); if ($i -lt 0) { throw "no trobat: $que" }
  if ($t.IndexOf($a, $i + 1, [StringComparison]::Ordinal) -ge 0) { throw "duplicat: $que" }
  $t.Remove($i, $a.Length).Insert($i, $b)
}
function Write-Dist([string]$rel, [string]$t) { [IO.File]::WriteAllText((Join-Path $dist $rel), $t, $U) }

if (Test-Path $dist) { Remove-Item $dist -Recurse -Force }
New-Item -ItemType Directory -Force (Join-Path $dist 'eines') | Out-Null
$eines = [ordered]@{ diedric = 'Diedric'; axonometria = 'Axonometria'; perspectiva = 'Perspectiva'; ombres = 'Ombres'; cobertes = 'Cobertes' }
$pont = (Read-Src 'comu/pont_examen.js').Trim()

# portada i eines
$portada = Expand-Src (Read-Src 'portada/index.html') 'portada'
Write-Dist 'index.html' $portada
$web = [ordered]@{}
foreach ($k in $eines.Keys) {
  $t = Expand-Src (Read-Src "$k/index.html") $k
  Write-Dist "eines/$($eines[$k])_representacio_lineal.html" $t
  # a la web, cada eina porta el pont que fa servir «Dissenya un examen»
  $e = "`n}`n</script>`n<!--gdhome-->"; $i = $t.IndexOf($e, [StringComparison]::Ordinal); if ($i -lt 0) { throw "pont $k" }
  $t = $t.Insert($i, "`n$pont"); $web[$eines[$k]] = $t
  Write-Dist "$($eines[$k]).html" $t
}

# zip de la web
Add-Type -AssemblyName System.IO.Compression, System.IO.Compression.FileSystem
$z = [IO.Compression.ZipFile]::Open((Join-Path $dist 'Representacio_lineal.zip'), 'Create')
foreach ($f in Get-ChildItem $dist -Filter *.html -File) { [void][IO.Compression.ZipFileExtensions]::CreateEntryFromFile($z, $f.FullName, $f.Name) }
$z.Dispose()

# tot en un: les eines van a dins com a text i la portada les obre en un marc
$blk = ''
foreach ($n in $web.Keys) {
  $t = $web[$n]; if ($t.Contains('<@')) { throw "marca present a $n" }
  $t = Swap-One $t "try{var q=new URLSearchParams(location.search).get('lang');if(q==='es'||q==='ca')L=q}catch(e){}" 'L=GDBOOT.lang;' "$n idioma"
  $t = Swap-One $t "var u=new URL(location.href);u.searchParams.set('lang',es?'ca':'es');location.replace(u.toString())" "parent.postMessage({gd:'lang',v:es?'ca':'es',l:GDBOOT.l},'*')" "$n botó d'idioma"
  $t = Swap-One $t "if(push&&location.hash!=='#'+l.id)try{history.replaceState(null,'','#'+l.id)}catch(e){}" "if(push||GDBOOT.l){GDBOOT.l=l.id;parent.postMessage({gd:'at',l:l.id},'*')}" "$n lliçó"
  $t = Swap-One $t 'select(location.hash.slice(1));if(document.fonts)' 'select(GDBOOT.l);if(document.fonts)' "$n inici"
  $i = $t.IndexOf('<!--gdhome-->'); $j = $t.IndexOf('<!--/gdhome-->'); if ($i -lt 0 -or $j -lt $i) { throw "$n enllaç a la portada" }
  $t = $t.Remove($i, $j - $i).Insert($i, '<script>{const a=document.getElementById("home");a.hidden=false;a.href="#";a.addEventListener("click",e=>{e.preventDefault();parent.postMessage({gd:"home"},"*")})}</script>')
  $t = [regex]::Replace($t, '<(?=/?script|!--)', '<@', 'IgnoreCase')
  $blk += "<script type=`"text/plain`" id=`"gd-$n`">" + $t + "</script>`n"
}
$css = '<style>#gdapp{position:fixed;inset:0;z-index:1000;background:#fff}#gdapp[hidden]{display:none}#gdapp iframe{display:block;width:100%;height:100%;border:0}html.inapp,html.inapp body{overflow:hidden}</style>'
$h = $portada
$k = $h.LastIndexOf('</head>'); $h = $h.Insert($k, $css)
$k = $h.LastIndexOf('</body>'); $h = $h.Insert($k, "<div id=`"gdapp`" hidden></div>`n$blk<script>`n" + (Read-Src 'comu/tot_en_un.js') + "</script>`n")
Write-Dist 'Representacio_lineal_tot_en_un.html' $h
Get-ChildItem $dist -Recurse -File | ForEach-Object { '{0,9}  {1}' -f $_.Length, $_.Name }
