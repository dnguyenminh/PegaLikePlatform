# language: vi
@api @case
Tính năng: Assignment Routing
  Là một operator BPM Platform
  Tôi muốn nhận và xử lý assignments
  Để hoàn thành công việc được giao

  Bối cảnh:
    Cho hệ thống đã có CaseType "Work-Loan-PersonalLoan"

  # Worklist routing — assigned_to operator
  Tình huống: Worklist trả về assignments của operator hiện tại
    Cho tôi đã đăng nhập là operator "operator001"
    Và có assignment gán cho "operator001"
    Khi tôi lấy worklist
    Thì worklist chứa assignment của tôi

  Tình huống: Worklist routing — assignment gán trực tiếp cho operator
    Cho tôi đã tạo case và gán assignment cho operator "worker01"
    Khi tôi lấy worklist của operator "worker01"
    Thì response status là 200
    Và worklist response chứa ít nhất 1 assignment

  # Worklist — empty worklist for operator with no assignments
  Tình huống: Worklist rỗng cho operator không có assignment
    Khi tôi lấy worklist của operator "no-assignments-operator"
    Thì response status là 200

  # Workbasket routing — work_queue
  Tình huống: Workbasket trả về assignments trong queue
    Cho có assignment trong workbasket "LoanProcessing"
    Khi tôi lấy workbasket "LoanProcessing"
    Thì workbasket chứa assignments

  Tình huống: Workbasket routing — assignment gán vào work queue
    Cho tôi đã tạo case và gán assignment vào queue "LoanReview"
    Khi tôi lấy workbasket theo tên "LoanReview"
    Thì response status là 200

  # Complete assignment advances flow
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

  Tình huống: Complete assignment — case advance đến step tiếp theo
    Cho tôi đã tạo case với flow và assignment đang OPEN
    Khi tôi complete assignment hiện tại với action "Submit"
    Thì response status là 200
    Và case status không còn là "New"
