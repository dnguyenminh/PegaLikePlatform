
$modules = @("pega-core", "pega-ui", "pega-data", "pega-case", "pega-workflow", "pega-decision", "pega-security", "pega-reporting", "pega-sla", "pega-app", "pega-integration", "pega-devops", "pega-notification", "pega-agentic")

$classToNewPackage = @{}

Write-Host "Phase 1: Building class map..."
foreach ($mod in $modules) {
    $stripped = $mod.Replace("pega-", "")
    $javaBases = @("src\main\java", "src\test\java")
    foreach ($base in $javaBases) {
        $fullBase = Join-Path (Get-Location) "$mod\$base"
        if (Test-Path $fullBase) {
            Get-ChildItem -Path $fullBase -Filter "*.java" -Recurse | ForEach-Object {
                $content = Get-Content $_.FullName -Raw
                if ($content -match "package\s+(com\.antigravity\.pega(\.[a-zA-Z0-9\.]+)?);") {
                    $oldPkg = $matches[1]
                    $subPkg = if ($oldPkg -eq "com.antigravity.pega") { "" } else { $oldPkg.Replace("com.antigravity.pega.", "") }
                    $newPkg = if ($subPkg -eq "") { "vn.com.fecredit.bpm.$stripped" } else { "vn.com.fecredit.bpm.$stripped.$subPkg" }
                    $className = [System.IO.Path]::GetFileNameWithoutExtension($_.Name)
                    $classToNewPackage["$oldPkg.$className"] = "$newPkg.$className"
                }
            }
        }
    }
}

Write-Host "Phase 2: Updating file contents..."
$sortedClasses = $classToNewPackage.Keys | Sort-Object { $_.Length } -Descending
foreach ($file in (Get-ChildItem -Path . -Include "*.java", "*.gradle", "*.xml", "*.yml", "*.properties" -Recurse -File)) {
    if ($file.FullName -like "*\build\*" -or $file.FullName -like "*\.gradle\*" -or $file.FullName -like "*\.git\*") { continue }
    $content = Get-Content $file.FullName -Raw
    $updated = $false
    
    # 2a: Update imports and fully qualified names using class map
    foreach ($oldClass in $sortedClasses) {
        if ($content.Contains($oldClass)) {
            $content = $content.Replace($oldClass, $classToNewPackage[$oldClass])
            $updated = $true
        }
    }
    
    # 2b: Update package declarations (module-specific)
    foreach ($mod in $modules) {
        if ($file.FullName.Contains("\$mod\")) {
             $stripped = $mod.Replace("pega-", "")
             if ($content -match "package\s+com\.antigravity\.pega(\.[a-zA-Z0-9\.]+)?;") {
                 $fullMatch = $matches[0]
                 $oldPkgPart = $matches[1]
                 $subPkg = if ($oldPkgPart -eq "com.antigravity.pega") { "" } else { $oldPkgPart.Replace("com.antigravity.pega.", "") }
                 $newPkg = if ($subPkg -eq "") { "package vn.com.fecredit.bpm.$stripped;" } else { "package vn.com.fecredit.bpm.$stripped.$subPkg;" }
                 if ($fullMatch -ne $newPkg) {
                     $content = $content.Replace($fullMatch, $newPkg)
                     $updated = $true
                 }
             }
        }
    }

    # 2c: General string replacement for remaining root package references (e.g. Scan packages)
    if ($content -match "com\.antigravity\.pega") {
        # This is for things like basePackages = {"com.antigravity.pega"}
        # We replace with vn.com.fecredit.bpm
        $content = $content.Replace("com.antigravity.pega", "vn.com.fecredit.bpm")
        $updated = $true
    }

    if ($updated) {
        $content | Set-Content $file.FullName -NoNewline
    }
}

Write-Host "Phase 3: Moving directories..."
foreach ($mod in $modules) {
    $stripped = $mod.Replace("pega-", "")
    $javaBases = @("src\main\java", "src\test\java")
    foreach ($base in $javaBases) {
        $oldPath = Join-Path $mod "$base\com\antigravity\pega"
        if (Test-Path $oldPath) {
            $newBase = Join-Path $mod "$base\vn\com\fecredit\bpm"
            $newPath = Join-Path $newBase $stripped
            if (!(Test-Path $newBase)) { New-Item -ItemType Directory -Path $newBase -Force | Out-Null }
            Move-Item $oldPath $newPath -Force
            Write-Host "Moved $oldPath to $newPath"
            
            # Remove the empty com\antigravity\pega structure
            $comDir = Join-Path $mod "$base\com"
            if (Test-Path $comDir) { Remove-Item $comDir -Recurse -Force }
        }
    }
}
Write-Host "Refactor complete."
