# language: vi
@journey @api @ui
Tính năng: Hành trình xử lý Vay Cá Nhân từ đầu đến cuối
  Mô phỏng cách một Case Worker trong Pega xử lý đơn vay:
  - Tạo case mới → case xuất hiện trên worklist
  - Mở case → thấy layout 3 cột Constellation
  - Điền thông tin → Submit → case chuyển stage
  - Manager phê duyệt → case resolved

  # === PHẦN 1: TẠO CASE VÀ KIỂM TRA WORKLIST (API) ===

  Tình huống: Tạo đơn vay cá nhân mới
    Khi tôi gọi API tạo case với caseType "Work-Loan-PersonalLoan"
    Thì response trả về status 201
    Và case mới có caseId bắt đầu bằng "C-"
    Và case mới có status "New"
    Và case mới có currentStage "Thu Thập Thông Tin"

  Tình huống: Case mới xuất hiện trên worklist của operator
    Cho đã có case "Work-Loan-PersonalLoan" gán cho operator "operator001"
    Khi tôi gọi API lấy worklist của "operator001"
    Thì worklist chứa ít nhất 1 assignment
    Và assignment đầu tiên có status "OPEN"

  # === PHẦN 2: XỬ LÝ CASE - THU THẬP THÔNG TIN ===

  Tình huống: Operator điền thông tin khách hàng và submit
    Cho đã có case "Work-Loan-PersonalLoan" đang ở stage "Thu Thập Thông Tin"
    Khi tôi gọi API cập nhật case data:
      | field          | value            |
      | CustomerName   | Nguyen Van A     |
      | LoanAmount     | 500000000        |
      | LoanType       | PersonalLoan     |
      | DateOfBirth    | 1990-05-15       |
    Thì response trả về status 200
    Khi tôi gọi API complete assignment với action "Submit"
    Thì case chuyển sang stage "Thẩm Định"

  # === PHẦN 3: THẨM ĐỊNH - DECISION TABLE ĐÁNH GIÁ RỦI RO ===

  Tình huống: Hệ thống đánh giá rủi ro bằng Decision Table
    Cho đã có Decision Table "RiskAssessment" với strategy FIRST_HIT
    Khi tôi gọi API evaluate Decision Table "RiskAssessment" với:
      | creditScore | loanAmount |
      | 750         | 400000000  |
    Thì kết quả đánh giá rủi ro là "LOW"

  Tình huống: Decision Table trả về HIGH khi credit score thấp
    Khi tôi gọi API evaluate Decision Table "RiskAssessment" với:
      | creditScore | loanAmount  |
      | 500         | 900000000   |
    Thì kết quả đánh giá rủi ro là "HIGH"

  # === PHẦN 4: PHÊ DUYỆT ===

  Tình huống: Manager phê duyệt đơn vay
    Cho đã có case "Work-Loan-PersonalLoan" đang ở stage "Thẩm Định"
    Và case có assignment gán cho manager
    Khi tôi gọi API complete assignment với action "Approve"
    Thì case chuyển sang stage "Giải Ngân"

  Tình huống: Manager từ chối đơn vay
    Cho đã có case "Work-Loan-PersonalLoan" đang ở stage "Thẩm Định"
    Và case có assignment gán cho manager
    Khi tôi gọi API complete assignment với action "Reject"
    Thì case có status "Resolved-Rejected"

  # === PHẦN 5: GIẢI NGÂN VÀ KẾT THÚC ===

  Tình huống: Hoàn tất giải ngân và resolve case
    Cho đã có case "Work-Loan-PersonalLoan" đang ở stage "Giải Ngân"
    Khi tôi gọi API resolve case với resolution "Completed"
    Thì case có status "Resolved-Completed"
    Và case có resolvedAt khác null

  # === PHẦN 6: AUDIT TRAIL ===

  Tình huống: Mọi thay đổi được ghi vào audit trail
    Cho đã có case đã đi qua toàn bộ lifecycle
    Khi tôi gọi API lấy audit trail của case
    Thì audit trail chứa event "case.created"
    Và audit trail chứa event "case.stage.entered"
    Và audit trail chứa event "case.assigned"
    Và số lượng audit entries lớn hơn hoặc bằng 4

  # === PHẦN 7: CASE KHÔNG THỂ QUAY LẠI SAU KHI RESOLVED ===

  Tình huống: Case đã resolved không thể advance tiếp
    Cho đã có case với status "Resolved-Completed"
    Khi tôi gọi API advance stage
    Thì response trả về status 409
