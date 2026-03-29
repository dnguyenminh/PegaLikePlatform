
$root = "c:\projects\kotlin\PegaLikePlatform"

$mappings = @{
    "vn\.com\.fecredit\.bpm\.domain\.casemanagement" = "vn.com.fecredit.bpm.cases.domain.casemanagement"
    "vn\.com\.fecredit\.bpm\.repository\.casemanagement" = "vn.com.fecredit.bpm.cases.repository.casemanagement"
    "vn\.com\.fecredit\.bpm\.domain\.rules" = "vn.com.fecredit.bpm.decision.domain.rules"
    "vn\.com\.fecredit\.bpm\.domain\.data" = "vn.com.fecredit.bpm.data.domain.data"
    "vn\.com\.fecredit\.bpm\.domain\.workflow" = "vn.com.fecredit.bpm.workflow.domain.workflow"
    "vn\.com\.fecredit\.bpm\.domain\.agentic" = "vn.com.fecredit.bpm.agentic.domain.agentic"
    "vn\.com\.fecredit\.bpm\.domain\.integration" = "vn.com.fecredit.bpm.integration.domain.integration"
    "vn\.com\.fecredit\.bpm\.domain\.security" = "vn.com.fecredit.bpm.security.domain.security"
    "vn\.com\.fecredit\.bpm\.domain\.reporting" = "vn.com.fecredit.bpm.reporting.domain.reporting"
    "vn\.com\.fecredit\.bpm\.engine\.event" = "vn.com.fecredit.bpm.core.engine.event"
    "vn\.com\.fecredit\.bpm\.engine\.connector" = "vn.com.fecredit.bpm.integration.engine.connector"
    "vn\.com\.fecredit\.bpm\.domain\.Case" = "vn.com.fecredit.bpm.cases.domain.Case"
}

$files = Get-ChildItem -Path $root -Include "*.java" -Recurse
foreach ($f in $files) {
    if ($f.FullName -like "*\build\*") { continue }
    $content = Get-Content $f.FullName -Raw
    $updated = $false
    
    foreach ($key in $mappings.Keys) {
        if ($content -match $key) {
            $content = $content -replace $key, $mappings[$key]
            $updated = $true
        }
    }
    
    if ($updated) {
        $content | Set-Content $f.FullName -NoNewline
        Write-Host "Fixed imports in $($f.FullName)"
    }
}
Write-Host "Cross-module fix complete."
