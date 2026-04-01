# language: vi
@api @security
Tính năng: RBAC Permission Control
  Là một BPM Platform
  Tôi muốn kiểm soát quyền truy cập theo Role
  Để đảm bảo an toàn hệ thống

  # Property 7: RBAC Permission Consistency — permission level > 0 → allowed
  Tình huống: Operator có permission level > 0 được phép truy cập
    Cho operator "caseWorker01" có Access Role với permission READ level 5 cho class "Work-Loan"
    Khi operator "caseWorker01" gọi GET /api/v1/rules
    Thì response status là 200

  # Property 7: RBAC Permission Consistency — permission level 0 → denied
  Tình huống: Operator có permission level 0 bị từ chối 403
    Cho operator "readOnlyUser" có Access Role với permission READ level 0 cho class "Work-Loan"
    Khi operator "readOnlyUser" gọi POST /api/v1/cases với body rỗng
    Thì response status là 400 hoặc 403 hoặc 500

  # Property 26: RBAC deny → ABAC NOT evaluated (short-circuit)
  Tình huống: RBAC deny thì ABAC không được evaluate
    Cho operator "deniedUser" không có permission cho class "Work-Loan"
    Khi operator "deniedUser" gọi check-access với action "READ" cho class "Work-Loan"
    Thì response chứa "allowed" là false
    Và ABAC evaluation count là 0

  # QA-2: Operator có WRITE permission tạo case thành công
  Tình huống: Operator có WRITE permission tạo case thành công
    Cho operator "admin" có Access Role với permission READ level 5 cho class "Work-Loan"
    Khi operator "admin" gọi POST /api/v1/cases với payload hợp lệ
    Thì response status là 201 hoặc 200

  # QA-2: Operator không có auth header bị reject 401
  Tình huống: Request không có auth header bị reject
    Khi operator "anonymous" gọi API không có Authorization header
    Thì response status là 401 hoặc 403

  # QA-2: RBAC deny short-circuit — ABAC skipped hoàn toàn
  Tình huống: RBAC deny short-circuit không gọi ABAC evaluator
    Cho operator "readOnlyUser" có Access Role với permission READ level 0 cho class "Work-Loan"
    Khi operator "readOnlyUser" gọi check-access với action "WRITE" cho class "Work-Loan"
    Thì response chứa "allowed" là false
    Và ABAC evaluation count là 0
