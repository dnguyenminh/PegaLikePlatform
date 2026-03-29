$body = @{username="admin";password="password123"} | ConvertTo-Json
$login = Invoke-RestMethod -Uri "http://localhost:8080/api/v1/auth/login" -Method POST -ContentType "application/json" -Body $body
$token = $login.token
Write-Host "Token: $($token.Substring(0,50))..."

# Test with token
$headers = @{Authorization="Bearer $token"}
try {
    $r = Invoke-WebRequest -Uri "http://localhost:8080/api/v1/rules" -Method GET -Headers $headers -UseBasicParsing
    Write-Host "GET /api/v1/rules: $($r.StatusCode)"
} catch {
    Write-Host "GET /api/v1/rules: $($_.Exception.Response.StatusCode.value__)"
}

try {
    $caseBody = @{caseType="Work-Loan-PersonalLoan";initialData=@{}} | ConvertTo-Json
    $r = Invoke-WebRequest -Uri "http://localhost:8080/api/v1/cases" -Method POST -ContentType "application/json" -Headers $headers -Body $caseBody -UseBasicParsing
    Write-Host "POST /api/v1/cases: $($r.StatusCode)"
} catch {
    Write-Host "POST /api/v1/cases: $($_.Exception.Response.StatusCode.value__) $($_.Exception.Message)"
}
