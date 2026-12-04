# Publica dist/ en la rama gh-pages de forma controlada.
# Sustituye a `gh-pages`, que en Windows falla con rutas largas
# (assets/node_modules/...) y con permisos al limpiar su clon temporal.
$ErrorActionPreference = "Stop"

$repo = Split-Path -Parent $PSScriptRoot          # raíz del proyecto
$dist = Join-Path $repo "dist"
$tmp  = Join-Path $env:TEMP ("gh-pages-publish-" + [guid]::NewGuid().ToString("N"))

if (-not (Test-Path (Join-Path $dist "index.html"))) {
    throw "No existe dist/index.html. Ejecuta primero npm run predeploy."
}

Write-Host ">> Obteniendo la rama gh-pages..."
git -C $repo fetch origin gh-pages --force
if ($LASTEXITCODE -ne 0) { throw "No se pudo obtener la rama gh-pages." }

Write-Host ">> Creando area de trabajo temporal..."
git -C $repo worktree add --detach $tmp origin/gh-pages
if ($LASTEXITCODE -ne 0) { throw "No se pudo crear el worktree." }

try {
    # Limpiar el contenido anterior (se conserva .git)
    Get-ChildItem -Path $tmp -Force |
        Where-Object { $_.Name -ne ".git" } |
        Remove-Item -Recurse -Force

    # Copiar dist/ (incluyendo archivos ocultos: .nojekyll, .gitignore, _expo)
    Get-ChildItem -Path $dist -Force | ForEach-Object {
        $dest = Join-Path $tmp $_.Name
        if ($_.PSIsContainer) { Copy-Item $_.FullName $dest -Recurse -Force }
        else { Copy-Item $_.FullName $dest -Force }
    }

    # -f ignora cualquier .gitignore heredado (romperia assets/node_modules)
    git -C $tmp add -A -f
    if ($LASTEXITCODE -ne 0) { throw "git add fallo." }

    $status = git -C $tmp status --porcelain
    if (-not $status) {
        Write-Host ">> Sin cambios que publicar."
        return
    }

    $count = ($status | Measure-Object).Count
    Write-Host ">> Publicando $count archivo(s)..."
    git -C $tmp commit -m "Deploy: $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')" | Out-Null
    if ($LASTEXITCODE -ne 0) { throw "git commit fallo." }

    git -C $tmp push origin HEAD:gh-pages
    if ($LASTEXITCODE -ne 0) { throw "git push fallo." }

    Write-Host ">> Publicado correctamente en GitHub Pages."
}
finally {
    git -C $repo worktree remove --force $tmp 2>$null
}