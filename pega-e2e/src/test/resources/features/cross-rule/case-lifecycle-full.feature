# language: vi
@cross-rule @case-lifecycle-integration
Tính năng: Case Lifecycle tích hợp đầy đủ các Rule Types
  Một Case đi qua toàn bộ lifecycle sử dụng nhiều rule types phối hợp.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Case lifecycle đầy đủ — Stage → Process → Flow → Decision → SLA → Notification
    Cho đã có CaseType "PersonalLoan" với 3 stages:
      | stage          | type       | flow            |
      | Thu Thập       | PRIMARY    | CollectInfoFlow |
      | Thẩm Định      | PRIMARY    | ApprovalFlow    |
      | Giải Ngân      | RESOLUTION | DisbursementFlow |
    Và đã có Flow "CollectInfoFlow" với Assignment → DataTransform "SetDefaults"
    Và đã có Flow "ApprovalFlow" với Decision (When Rule "IsApproved") → Approve/Reject
    Và đã có SLA "LoanSLA" với goal 24 giờ và deadline 48 giờ
    Và đã có Correspondence "LoanApproved" cho notification khi approve
    Khi tôi tạo case loại "PersonalLoan"
    Thì case ở stage "Thu Thập" với status "New"
    Và SLA instance được tạo cho case
    Khi tôi complete assignment ở stage "Thu Thập" với data đầy đủ
    Thì case advance sang stage "Thẩm Định"
    Và Flow "ApprovalFlow" được start
    Khi Decision evaluate ".ApprovalStatus" = "Approved"
    Thì case advance sang stage "Giải Ngân"
    Và Correspondence "LoanApproved" được gửi
    Và case resolved với status "Resolved-Completed"

  Tình huống: Case với child case — parent-child data propagation
    Cho đã có CaseType "LoanApplication" với CreateCaseShape tạo child "CreditCheck"
    Khi tôi tạo case loại "LoanApplication"
    Và Flow đến CreateCaseShape
    Thì child case "CreditCheck" được tạo
    Và child case nhận data từ parent (PARENT_TO_CHILD propagation)
    Khi child case "CreditCheck" resolved
    Thì parent case advance tiếp

  Tình huống: Case với Alternate Stage — rejection flow
    Cho đã có CaseType với Alternate Stage "Rejection"
    Khi case đang ở stage "Thẩm Định"
    Và approval bị reject
    Thì case chuyển sang Alternate Stage "Rejection"
    Và case status là "Pending-Rejection"
    Khi operator xử lý rejection
    Thì case có thể quay lại PRIMARY stage hoặc resolve

  Tình huống: Case locking — optimistic lock conflict
    Cho đã có case với locking strategy "OPTIMISTIC"
    Khi user A mở case (version 1)
    Và user B mở case (version 1)
    Và user A save thành công (version → 2)
    Khi user B cố save (version 1)
    Thì conflict detected (version mismatch)
    Và user B nhận thông báo reload case

  Tình huống: Audit trail ghi nhận mọi cross-rule interactions
    Khi case đi qua lifecycle đầy đủ
    Thì audit trail chứa entries cho:
      | eventType              |
      | case.created           |
      | case.stage.entered     |
      | flow.started           |
      | flow.assignment.created |
      | flow.decision.evaluated |
      | case.resolved          |
