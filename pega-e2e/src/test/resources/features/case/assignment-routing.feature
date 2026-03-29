# language: vi
@api @case
Tính năng: Assignment Routing
  Là một operator BPM Platform
  Tôi muốn nhận và xử lý assignments
  Để hoàn thành công việc được giao

  Bối cảnh:
    Cho hệ thống đã có CaseType "Work-Loan-PersonalLoan"

  Tình huống: Worklist trả về assignments của operator hiện tại
    Cho tôi đã đăng nhập là operator "operator001"
    Và có assignment gán cho "operator001"
    Khi tôi lấy worklist
    Thì worklist chứa assignment của tôi

  Tình huống: Workbasket trả về assignments trong queue
    Cho có assignment trong workbasket "LoanProcessing"
    Khi tôi lấy workbasket "LoanProcessing"
    Thì workbasket chứa assignments

  Tình huống: Complete assignment chuyển status thành COMPLETED
    Cho có assignment OPEN gán cho tôi
    Khi tôi complete assignment với action "Submit" và form data:
      | field        | value        |
      | CustomerName | Nguyen Van B |
    Thì assignment có status "COMPLETED"

  Tình huống: Complete assignment advance flow
    Cho có case với flow đang ở AssignmentShape
    Khi tôi complete assignment với action "Submit"
    Thì flow advance đến shape tiếp theo
