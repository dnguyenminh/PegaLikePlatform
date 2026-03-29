# language: vi
@api @monitoring
Tính năng: Monitoring và Observability
  Là một BPM Platform
  Tôi muốn monitor hệ thống qua metrics và audit logs

  # Business Metrics
  Tình huống: Metrics endpoint trả về business metrics
    Khi tôi gọi GET /actuator/metrics/bpm.cases.created.total
    Thì response chứa metric value

  Tình huống: Rule resolution duration metric
    Khi tôi resolve 1 rule
    Và tôi gọi GET /actuator/metrics/bpm.rule.resolution.duration
    Thì metric có count >= 1

  # Audit Log
  Tình huống: Audit log ghi nhận mọi thay đổi
    Cho tôi đã tạo case và advance stage
    Khi tôi search audit log cho case đó
    Thì audit log chứa entries với timestamp, operator, action

  # System Status
  Tình huống: System status API trả về degraded components
    Khi tôi gọi GET /api/v1/system/status
    Thì response chứa "degradedComponents" array
    Và response chứa "message"

  # Health check
  Tình huống: Health check endpoint
    Khi tôi gọi GET /actuator/health
    Thì response status là 200
    Và response chứa status "UP"
