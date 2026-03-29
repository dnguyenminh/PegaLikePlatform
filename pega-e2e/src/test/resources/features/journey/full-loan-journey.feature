# language: vi
@api @journey
Tính năng: Full Loan Application Journey — End-to-End
  Là một operator BPM Platform
  Tôi muốn xử lý hoàn chỉnh một đơn vay cá nhân
  Để verify toàn bộ cross-module integration

  Tình huống: Loan application từ tạo đến giải ngân
    # Stage 1: Thu Thập Thông Tin
    Cho tôi đã đăng nhập là operator "caseWorker01"
    Khi tôi tạo case mới với caseType "Work-Loan-PersonalLoan"
    Thì case có status "New"
    Và case có caseId format "C-" theo sau bởi số

    Khi flow "CollectLoanInfo" được start tự động
    Thì flow instance có status "RUNNING"

    Khi tôi complete assignment "Nhập Hồ Sơ" với data:
      | field        | value          |
      | CustomerName | Nguyen Van A   |
      | LoanAmount   | 500000000      |
      | LoanType     | PersonalLoan   |
    Thì case advance đến stage "Thẩm Định"
    Và case có status "Pending-Approval"
    Và audit trail chứa event "case.stage.entered"

    # Stage 2: Thẩm Định
    Khi Decision Table "RiskAssessment" evaluate với creditScore=750
    Thì kết quả risk level là "LOW"

    Khi manager "manager01" complete assignment "Phê Duyệt" với action "Approve"
    Thì case advance đến stage "Giải Ngân"
    Và case có status "Open"

    # Stage 3: Giải Ngân
    Khi automation step "Xử Lý Giải Ngân" thực thi
    Thì case được resolve với status "Resolved-Completed"
    Và resolvedAt không null
    Và notification email được gửi cho customer

  Tình huống: Loan application bị từ chối → Alternate Stage
    Cho tôi đã tạo case và advance đến stage "Thẩm Định"
    Khi manager "manager01" complete assignment "Phê Duyệt" với action "Reject"
    Thì case chuyển sang Alternate Stage "Từ Chối"
    Và case có status "Resolved-Rejected"

  Tình huống: SLA escalation trong quá trình xử lý
    Cho tôi đã tạo case với SLA goal 2 giờ
    Và assignment đang mở quá 2 giờ
    Khi SLA scheduler chạy
    Thì urgency tăng
    Và notification escalation được gửi cho manager
