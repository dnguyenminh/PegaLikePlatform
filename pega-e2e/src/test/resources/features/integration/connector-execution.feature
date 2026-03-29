# language: vi
@api @integration
Tính năng: Integration Connector Execution
  Là một BPM Platform
  Tôi muốn execute connectors với resilience patterns
  Để tích hợp hệ thống bên ngoài an toàn

  Tình huống: REST Connector execute thành công
    Cho hệ thống đã có REST Connector "GetCustomer" trỏ đến mock endpoint
    Khi tôi execute connector "GetCustomer" với params customerId = "C001"
    Thì response status là 200
    Và connector response chứa data
    Và executionTimeMs được ghi nhận

  Tình huống: REST Connector timeout trả về 504
    Cho hệ thống đã có REST Connector "SlowService" với timeout 1 giây
    Và mock endpoint delay 5 giây
    Khi tôi execute connector "SlowService"
    Thì response status là 504

  Tình huống: REST Connector retry khi gặp 500
    Cho hệ thống đã có REST Connector "FlakyService" với retryCount 3
    Và mock endpoint trả 500 lần đầu, 200 lần thứ 2
    Khi tôi execute connector "FlakyService"
    Thì response status là 200
    Và connector đã retry 1 lần

  Tình huống: Circuit Breaker mở khi quá nhiều lỗi
    Cho hệ thống đã có REST Connector "UnstableService" với circuitBreaker threshold 3
    Khi tôi execute connector "UnstableService" thất bại 3 lần liên tiếp
    Thì lần execute thứ 4 trả về 503
    Và response chứa thông tin circuit breaker OPEN

  Tình huống: Test connection trước khi sử dụng
    Cho hệ thống đã có REST Connector "TestableService"
    Khi tôi gọi POST /api/v1/connectors/TestableService/test
    Thì response chứa "success" boolean
    Và response chứa "latencyMs"

  Tình huống: SQL Connector execute query thành công
    Cho hệ thống đã có SQL Connector "GetLoanData"
    Khi tôi execute connector "GetLoanData" với params loanId = "L001"
    Thì response chứa data từ database
