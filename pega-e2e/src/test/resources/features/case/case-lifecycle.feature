# language: vi
@api @case
Tính năng: Case Lifecycle End-to-End
  Là một operator BPM Platform
  Tôi muốn quản lý vòng đời case từ tạo đến kết thúc
  Để xử lý các yêu cầu nghiệp vụ hoàn chỉnh

  Bối cảnh:
    Cho hệ thống đã có CaseType "Work-Loan-PersonalLoan" với 3 stages

  # Create case → status New, caseId format C-XXXXX
  Tình huống: Tạo case mới có status New và caseId đúng format
    Khi tôi tạo case mới với caseType "Work-Loan-PersonalLoan"
    Thì response status là 201
    Và case có status "New"
    Và caseId có format "C-" theo sau bởi số

  Tình huống: CaseId format C-XXXXX với ít nhất 5 ký tự số
    Khi tôi tạo case mới với caseType "Work-Loan-PersonalLoan"
    Thì response status là 201
    Và caseId khớp pattern "C-\\d{5,}"

  # Property 23: Advance stage New → Open → Pending-Approval → Resolved-Completed
  Tình huống: Advance case qua các stages theo đúng vòng đời
    Cho tôi đã tạo case mới với caseType "Work-Loan-PersonalLoan"
    Khi tôi advance stage với transition AUTO_ADVANCE
    Thì case có status "Open"
    Khi tôi advance stage với transition CONDITIONAL_ADVANCE
    Thì case có status chứa "Pending"

  Tình huống: Full lifecycle New → Open → Pending → Resolved
    Cho tôi đã tạo case và advance đến status "Open"
    Khi tôi advance case đến trạng thái "Pending-Approval"
    Và tôi resolve case với resolution "Completed"
    Thì case có status "Resolved-Completed"
    Và resolvedAt không null

  # Advance stages — verify currentStage changes
  Tình huống: Advance stage cập nhật currentStage
    Cho tôi đã tạo case mới với caseType "Work-Loan-PersonalLoan"
    Khi tôi advance stage với transition AUTO_ADVANCE
    Thì case currentStage không còn là stage đầu tiên

  # Resolve case with different resolutions
  Tình huống: Resolve case thành công
    Cho tôi đã tạo case mới với caseType "Work-Loan-PersonalLoan"
    Khi tôi resolve case với resolution "Completed"
    Thì case có status "Resolved-Completed"
    Và resolvedAt không null

  Tình huống: Resolve case với resolution Rejected
    Cho tôi đã tạo case mới với caseType "Work-Loan-PersonalLoan"
    Khi tôi resolve case với resolution "Rejected"
    Thì case có status "Resolved-Rejected"

  Tình huống: Resolve case với resolution Withdrawn
    Cho tôi đã tạo case mới với caseType "Work-Loan-PersonalLoan"
    Khi tôi resolve case với resolution "Withdrawn"
    Thì case có status "Resolved-Withdrawn"

  # Invalid transition Resolved → Open → 409
  Tình huống: Không cho transition từ Resolved sang trạng thái khác
    Cho tôi đã tạo và resolve case với resolution "Completed"
    Khi tôi advance stage với transition AUTO_ADVANCE
    Thì response status là 409

  Tình huống: Resolved case không thể advance — trả về lỗi 409
    Cho tôi đã tạo case và resolve với resolution "Rejected"
    Khi tôi thử advance case đã resolved
    Thì response status là 409
    Và response body chứa trường "error"

  # Invalid transition: advance with invalid transition type → 400
  Tình huống: Advance với transition type không hợp lệ trả về 400
    Cho tôi đã tạo case mới với caseType "Work-Loan-PersonalLoan"
    Khi tôi advance stage với transition INVALID_TYPE
    Thì response status là 400

  # Property 24: Audit trail immutability — history records only increase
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

  Tình huống: Audit trail immutable — count chỉ tăng qua nhiều thao tác
    Cho tôi đã tạo case và ghi nhận audit count ban đầu
    Khi tôi cập nhật case data với field "Note" giá trị "test"
    Và tôi ghi nhận audit count sau update
    Và tôi advance stage với transition AUTO_ADVANCE
    Thì audit count hiện tại lớn hơn audit count sau update
    Và audit count sau update lớn hơn hoặc bằng audit count ban đầu

  # Audit trail entries are immutable — cannot delete
  Tình huống: Audit trail entries không thể xóa
    Cho tôi đã tạo case mới với caseType "Work-Loan-PersonalLoan"
    Khi tôi gọi DELETE audit trail của case
    Thì response status là 405

  # Update case data
  Tình huống: Update case data thành công
    Cho tôi đã tạo case mới với caseType "Work-Loan-PersonalLoan"
    Khi tôi cập nhật case data với:
      | field        | value          |
      | CustomerName | Nguyen Van A   |
      | LoanAmount   | 500000000      |
    Thì response status là 200
    Và case data chứa "CustomerName" với giá trị "Nguyen Van A"
