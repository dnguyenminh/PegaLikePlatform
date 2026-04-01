# language: vi
@api @workflow
Tính năng: Flow Execution End-to-End
  Là một BPM Platform
  Tôi muốn thực thi flow từ Start đến End
  Để tự động hóa quy trình nghiệp vụ

  Bối cảnh:
    Cho hệ thống đã có Flow "CollectLoanInfo" cho case type "Work-Loan-PersonalLoan"

  # Start flow → tạo FlowInstance tại StartShape
  Tình huống: Start flow tạo FlowInstance với status RUNNING
    Cho tôi đã tạo case mới với caseType "Work-Loan-PersonalLoan"
    Khi tôi start flow "CollectLoanInfo" cho case
    Thì response status là 200
    Và flow instance có status "RUNNING"

  # Complete assignment → advance đến shape tiếp theo
  Tình huống: Complete assignment advance flow đến shape tiếp theo
    Cho tôi đã tạo case và start flow "CollectLoanInfo"
    Và flow đang ở AssignmentShape
    Khi tôi complete assignment với action "Submit"
    Thì flow advance đến shape tiếp theo

  # Decision shape evaluate When Rule → chọn nhánh
  Tình huống: Decision shape evaluate When Rule chọn nhánh đúng
    Cho tôi đã tạo case và start flow có DecisionShape
    Và DecisionShape tham chiếu When Rule "IsApproved"
    Khi flow đến DecisionShape và condition là true
    Thì flow đi theo nhánh "Yes"

  # Flow đến EndShape → status COMPLETED
  Tình huống: Flow đến End shape thì FlowInstance COMPLETED
    Cho tôi đã tạo case và start flow đơn giản Start-End
    Khi flow thực thi đến EndShape
    Thì flow instance có status "COMPLETED"

  # Property 16: Flow phải có đúng 1 Start và ≥1 End
  Tình huống: Flow không có Start shape bị reject khi validate
    Khi tôi tạo flow definition không có StartShape
    Thì response status là 400
    Và response chứa lỗi về thiếu Start shape

  Tình huống: Flow có đúng 1 Start và 2 End shapes hợp lệ
    Khi tôi tạo flow definition với 1 Start và 2 End shapes
    Thì response status là 201 hoặc 200

  # Property 17: Tất cả shapes phải reachable từ Start
  Tình huống: Flow có shape cô lập bị reject khi validate
    Khi tôi tạo flow definition có shape không kết nối
    Thì response status là 400
    Và response chứa lỗi về shape cô lập

  # QA-2: Start flow rồi complete toàn bộ → COMPLETED
  Tình huống: Flow chạy từ Start qua Assignment đến End thành COMPLETED
    Cho tôi đã tạo case và start flow "CollectLoanInfo"
    Và flow đang ở AssignmentShape
    Khi tôi complete assignment với action "Submit"
    Thì flow advance đến shape tiếp theo

  # QA-2: Decision branch No
  Tình huống: Decision shape chọn nhánh No khi condition false
    Cho tôi đã tạo case và start flow có DecisionShape
    Và DecisionShape tham chiếu When Rule "IsApproved"
    Khi flow đến DecisionShape và condition là false
    Thì flow đi theo nhánh "No"
