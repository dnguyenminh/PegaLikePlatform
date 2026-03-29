
$modules = @('pega-core', 'pega-ui', 'pega-data', 'pega-case', 'pega-workflow', 'pega-decision', 'pega-security', 'pega-reporting', 'pega-sla', 'pega-app', 'pega-integration', 'pega-devops', 'pega-notification', 'pega-agentic')

foreach ($mod in $modules) {
    $stripped = $mod.Replace('pega-', '')
    $files = Get-ChildItem -Path $mod -Include '*.java' -Recurse
    foreach ($f in $files) {
        $content = Get-Content $f.FullName -Raw
        $updated = $false
        
        $roots = @('domain', 'repository', 'service', 'engine', 'controller', 'exception')
        foreach ($root in $roots) {
            $oldImport = 'import vn.com.fecredit.bpm.' + $root + '.*;'
            $newImport = 'import vn.com.fecredit.bpm.' + $stripped + '.' + $root + '.*;'
            if ($content.Contains($oldImport)) {
                $content = $content.Replace($oldImport, $newImport)
                $updated = $true
            }
        }
        
        if ($updated) {
            $content | Set-Content $f.FullName -NoNewline
            Write-Host "Fixed imports in $($f.FullName)"
        }
    }
}
Write-Host "Wildcard fix complete."
