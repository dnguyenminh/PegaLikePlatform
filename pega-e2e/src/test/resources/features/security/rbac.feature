# language: vi
@api @security
Tính năng: RBAC Permission Control
  Là một BPM Platform
  Tôi muốn kiểm soát quyền truy cập theo Role
  Để đảm bảo an toàn hệ thống

  # Property 7: RBAC Permission Consistency
  Tình huống: User có permission READ được phép truy cập
    Cho operator "caseWorker01" có Access Role với permission READ level 5 cho class "Work-Loan"
    Khi operator "caseWorker01" gọi GET /api/v1/cases
    Thì response status là 200

  Tình huống: User không có permission bị từ chối
    Cho operator "readOnlyUser" có Access Role với permission READ level 0 cho class "Work-Loan"
    Khi operator "readOnlyUser" gọi POST /api/v1/cases
    Thì response status là 403

  # Property 26: RBAC Before ABAC Short-Circuit
  Tình huống: RBAC deny thì ABAC không evaluate
    Cho operator "deniedUser" không có permission cho class "Work-Loan"
    Khi operator "deniedUser" gọi GET /api/v1/cases
    Thì response status là 403
    Và ABAC evaluation count là 0
