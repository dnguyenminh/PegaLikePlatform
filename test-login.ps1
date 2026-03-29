$body = @{username="admin";password="password123"} | ConvertTo-Json
try {
    $r = Invoke-WebRequest -Uri "http://localhost:8080/api/v1/auth/login" -Method POST -ContentType "application/json" -Body $body -UseBasicParsing
    Write-Host "Status: $($r.StatusCode)"
    Write-Host "Body: $($r.Content)"
} catch {
    Write-Host "Error: $($_.Exception.Response.StatusCode.value__) $($_.Exception.Message)"
}
