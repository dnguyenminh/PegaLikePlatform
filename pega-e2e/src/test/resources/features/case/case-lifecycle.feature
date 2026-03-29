# language: vi
@api @case
Tính năng: Case Lifecycle End-to-End
  Là một operator BPM Platform
  Tôi muốn quản lý vòng đời case từ tạo đến kết thúc
  Để xử lý các yêu cầu nghiệp vụ hoàn chỉnh

  Bối cảnh:
    Cho hệ thống đã có CaseType "Work-Loan-PersonalLoan" với 3 stages

  # Property 23: Case Status Lifecycle Validity
  Tình huống: Tạo case mới có status New và caseId đúng format
    Khi tôi tạo case mới với caseType "Work-Loan-PersonalLoan"
    Thì response status là 201
    Và case có status "New"
    Và caseId có format "C-" theo sau bởi số

  Tình huống: Advance case qua các stages theo đúng vòng đời
    Cho tôi đã tạo case mới với caseType "Work-Loan-PersonalLoan"
    Khi tôi advance stage với transition AUTO_ADVANCE
    Thì case có status "Open"
    Khi tôi advance stage với transition CONDITIONAL_ADVANCE
    Thì case có status chứa "Pending"

  Tình huống: Resolve case thành công
    Cho tôi đã tạo case mới với caseType "Work-Loan-PersonalLoan"
    Khi tôi resolve case với resolution "Completed"
    Thì case có status "Resolved-Completed"
    Và resolvedAt không null

  Tình huống: Không cho transition từ Resolved sang trạng thái khác
    Cho tôi đã tạo và resolve case với resolution "Completed"
    Khi tôi advance stage với transition AUTO_ADVANCE
    Thì response status là 409

  Tình huống: Update case data thành công
    Cho tôi đã tạo case mới với caseType "Work-Loan-PersonalLoan"
    Khi tôi cập nhật case data với:
      | field        | value          |
      | CustomerName | Nguyen Van A   |
      | LoanAmount   | 500000000      |
    Thì response status là 200
    Và case data chứa "CustomerName" với giá trị "Nguyen Van A"

  # Property 24: Audit Trail Immutability
  Tình huống: Mọi thay đổi được ghi vào audit trail
    Cho tôi đã tạo case mới với caseType "Work-Loan-PersonalLoan"
    Khi tôi advance stage với transition AUTO_ADVANCE
    Và tôi lấy audit trail của case
    Thì audit trail có ít nhất 2 entries
    Và audit trail chứa event "case.created"
    Và audit trail chứa event "case.stage.entered"

  Tình huống: Audit trail chỉ tăng không giảm
    Cho tôi đã tạo case mới với caseType "Work-Loan-PersonalLoan"
    Và audit trail có số lượng entries ban đầu
    Khi tôi advance stage với transition AUTO_ADVANCE
    Thì số lượng audit entries lớn hơn ban đầu
