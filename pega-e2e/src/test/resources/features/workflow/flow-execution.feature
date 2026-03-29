# language: vi
@api @workflow
Tính năng: Flow Execution End-to-End
  Là một BPM Platform
  Tôi muốn thực thi flow từ Start đến End
  Để tự động hóa quy trình nghiệp vụ

  Bối cảnh:
    Cho hệ thống đã có Flow "CollectLoanInfo" cho case type "Work-Loan-PersonalLoan"

  Tình huống: Start flow tạo FlowInstance với status RUNNING
    Cho tôi đã tạo case mới với caseType "Work-Loan-PersonalLoan"
    Khi tôi start flow "CollectLoanInfo" cho case
    Thì response status là 200
    Và flow instance có status "RUNNING"

  Tình huống: Complete assignment advance flow đến shape tiếp theo
    Cho tôi đã tạo case và start flow "CollectLoanInfo"
    Và flow đang ở AssignmentShape
    Khi tôi complete assignment với action "Submit"
    Thì flow advance đến shape tiếp theo

  Tình huống: Decision shape evaluate When Rule chọn nhánh đúng
    Cho tôi đã tạo case và start flow có DecisionShape
    Và DecisionShape tham chiếu When Rule "IsApproved"
    Khi flow đến DecisionShape và condition là true
    Thì flow đi theo nhánh "Yes"

  Tình huống: Flow đến End shape thì FlowInstance COMPLETED
    Cho tôi đã tạo case và start flow đơn giản Start-End
    Khi flow thực thi đến EndShape
    Thì flow instance có status "COMPLETED"

  # Property 16: Flow Graph Structural Validity
  Tình huống: Flow không có Start shape bị reject khi validate
    Khi tôi tạo flow definition không có StartShape
    Thì response status là 400
    Và response chứa lỗi về thiếu Start shape

  # Property 17: Flow Graph Connectivity
  Tình huống: Flow có shape cô lập bị reject khi validate
    Khi tôi tạo flow definition có shape không kết nối
    Thì response status là 400
    Và response chứa lỗi về shape cô lập
