
# Fix for Java reserved keyword 'case'
$root = "c:\projects\kotlin\PegaLikePlatform"

# 1. Rename occurrences in files
$files = Get-ChildItem -Path $root -Include "*.java", "*.gradle", "*.xml", "*.yml", "*.properties" -Recurse
foreach ($f in $files) {
    if ($f.FullName -like "*node_modules*" -or $f.FullName -like "*\build\*") { continue }
    $content = Get-Content $f.FullName -Raw
    if ($content -match "vn\.com\.fecredit\.bpm\.case(\.|\s|;|$)") {
        $newContent = $content -replace "vn\.com\.fecredit\.bpm\.case", "vn.com.fecredit.bpm.cases"
        $newContent | Set-Content $f.FullName -NoNewline
        Write-Host "Updated imports/packages in $($f.FullName)"
    }
}

# 2. Rename directory
$caseDir = Join-Path $root "pega-case\src\main\java\vn\com\fecredit\bpm\case"
$targetDir = Join-Path $root "pega-case\src\main\java\vn\com\fecredit\bpm\cases"
if (Test-Path $caseDir) {
    Move-Item -Path $caseDir -Destination $targetDir -Force
    Write-Host "Renamed directory $caseDir to $targetDir"
}

# 3. Rename test directory
$caseTestDir = Join-Path $root "pega-case\src\test\java\vn\com\fecredit\bpm\case"
$targetTestDir = Join-Path $root "pega-case\src\test\java\vn\com\fecredit\bpm\cases"
if (Test-Path $caseTestDir) {
    Move-Item -Path $caseTestDir -Destination $targetTestDir -Force
    Write-Host "Renamed test directory $caseTestDir to $targetTestDir"
}

Write-Host "Case keyword fix complete."
