# language: vi
@api @journey
Tính năng: Full Loan Application Journey — End-to-End
  Là một operator BPM Platform
  Tôi muốn xử lý hoàn chỉnh một đơn vay cá nhân
  Để verify toàn bộ cross-module integration

  Bối cảnh:
    Cho hệ thống đã seed TestData với CaseType "Work-Loan-PersonalLoan"

  # ═══ CRITICAL PATH: Login → Worklist → Create → Fill → Submit → Decision → Approve → Resolve → Audit ═══

  Tình huống: Case Worker xử lý đơn vay từ tạo đến giải ngân thành công
    # Step 1: Login & Worklist
    Cho case worker "caseWorker01" đã đăng nhập vào hệ thống
    Khi tôi gọi API tạo case mới loại "Work-Loan-PersonalLoan"
    Thì response trả về status 201
    Và case mới có caseId bắt đầu bằng "C-"
    Và case mới có status "New"
    Và case mới có currentStage "Thu Thập Thông Tin"

    # Step 2: Worklist hiển thị case
    Khi tôi gọi API lấy worklist
    Thì worklist chứa ít nhất 1 assignment

    # Step 3: Điền thông tin khách hàng
    Khi tôi gọi API cập nhật case data với:
      | field        | value          |
      | CustomerName | Nguyen Van A   |
      | LoanAmount   | 500000000      |
      | LoanType     | PersonalLoan   |

    # Step 4: Submit → advance stage
    Khi tôi gọi API complete assignment hiện tại với action "Submit"
    Thì case hiện tại có status chứa "Pending"
    Và case hiện tại có currentStage "Thẩm Định"
    Và audit trail của case chứa event "case.stage.entered"

    # Step 5: Decision Table đánh giá rủi ro
    Khi tôi gọi API evaluate Decision Table "RiskAssessment" với creditScore 750
    Thì kết quả evaluate là "LOW"

    # Step 6: Manager phê duyệt
    Khi tôi gọi API complete assignment hiện tại với action "Approve"
    Thì case hiện tại có currentStage "Giải Ngân"

    # Step 7: Giải ngân & resolve
    Khi tôi gọi API resolve case hiện tại với resolution "Completed"
    Thì case hiện tại có status "Resolved-Completed"
    Và case hiện tại có resolvedAt khác null

    # Step 8: Audit trail đầy đủ
    Khi tôi gọi API lấy audit trail của case hiện tại
    Thì audit trail có ít nhất 4 entries

  # ═══ ALTERNATE PATH: Từ chối ═══

  Tình huống: Đơn vay bị từ chối chuyển sang Alternate Stage
    Cho case worker "caseWorker01" đã đăng nhập vào hệ thống
    Khi tôi gọi API tạo case mới loại "Work-Loan-PersonalLoan"
    Và tôi gọi API complete assignment hiện tại với action "Submit"
    Và tôi gọi API complete assignment hiện tại với action "Reject"
    Thì case hiện tại có status chứa "Rejected"

  # ═══ SLA ESCALATION TRONG QUÁ TRÌNH XỬ LÝ ═══

  Tình huống: SLA escalation tăng urgency khi vượt goal
    Cho case worker "caseWorker01" đã đăng nhập vào hệ thống
    Khi tôi gọi API tạo case mới loại "Work-Loan-PersonalLoan"
    Và tôi attach SLA "DefaultSLA" cho case hiện tại
    Và tôi trigger SLA check-escalate
    Thì case hiện tại có urgency lớn hơn hoặc bằng 10

  # ═══ NOTIFICATION SAU RESOLVE ═══

  Tình huống: Notification được gửi sau khi case resolved thành công
    Cho case worker "caseWorker01" đã đăng nhập vào hệ thống
    Khi tôi gọi API tạo case mới loại "Work-Loan-PersonalLoan"
    Và tôi gọi API cập nhật case data với:
      | field        | value          |
      | CustomerName | Nguyen Van B   |
      | LoanAmount   | 300000000      |
    Và tôi gọi API complete assignment hiện tại với action "Submit"
    Và tôi gọi API complete assignment hiện tại với action "Approve"
    Và tôi gọi API resolve case hiện tại với resolution "Completed"
    Thì case hiện tại có status "Resolved-Completed"
    Khi tôi lấy notifications cho case hiện tại
    Thì danh sách notifications không rỗng

  # ═══ DX API TRONG JOURNEY ═══

  Tình huống: DX API trả về view metadata đúng trong quá trình xử lý case
    Cho case worker "caseWorker01" đã đăng nhập vào hệ thống
    Khi tôi gọi API tạo case mới loại "Work-Loan-PersonalLoan"
    Và tôi gọi GET /api/dx/view cho case hiện tại
    Thì response chứa "metadata" với sections và fields
    Và response chứa "data" map
    Và response chứa "actions" list
