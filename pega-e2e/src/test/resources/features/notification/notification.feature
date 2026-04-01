# language: vi
@api @notification
Tính năng: Notification Service — Idempotence & Retry
  Là một BPM Platform
  Tôi muốn gửi thông báo đáng tin cậy
  Để user nhận được thông tin kịp thời

  # ═══ Template Render Idempotence ═══

  Tình huống: Render template nhiều lần với cùng input cho cùng output
    Cho hệ thống có notification template "LoanApproved" với variables
    Và case data cố định với CustomerName "Nguyen Van A" và LoanAmount "500000000"
    Khi tôi render template "LoanApproved" lần 1
    Và tôi render template "LoanApproved" lần 2
    Thì kết quả render lần 1 và lần 2 giống nhau

  Tình huống: Render template 3 lần liên tiếp đều cho kết quả giống nhau
    Cho hệ thống có notification template "LoanApproved" với variables
    Và case data cố định với CustomerName "Tran Thi B" và LoanAmount "200000000"
    Khi tôi render template "LoanApproved" lần 1
    Và tôi render template "LoanApproved" lần 2
    Và tôi render template "LoanApproved" lần 3
    Thì kết quả render lần 1 và lần 2 giống nhau
    Và kết quả render lần 2 và lần 3 giống nhau

  Tình huống: Render template với case data khác nhau cho output khác nhau
    Cho hệ thống có notification template "LoanApproved" với variables
    Khi tôi render template "LoanApproved" với CustomerName "A" và LoanAmount "100"
    Và tôi render template "LoanApproved" với CustomerName "B" và LoanAmount "200"
    Thì kết quả render lần 1 và lần 2 khác nhau

  # ═══ Notification Retry Bound ═══

  Tình huống: Gửi thất bại retry tối đa 3 lần rồi FAILED
    Cho hệ thống có notification gửi đến địa chỉ không tồn tại
    Khi notification được gửi và thất bại
    Thì hệ thống retry tối đa 3 lần
    Và sau 3 lần thất bại status là "FAILED"
    Và tổng số lần gọi send không quá 4

  Tình huống: Retry sử dụng exponential backoff
    Cho hệ thống có notification gửi đến địa chỉ không tồn tại
    Khi notification được gửi và thất bại
    Thì mỗi lần retry có delay tăng dần theo exponential backoff

  Tình huống: Notification thành công ở lần retry thứ 2 thì không retry thêm
    Cho hệ thống có notification thất bại lần 1 nhưng thành công lần 2
    Khi notification được gửi
    Thì notification có status cuối cùng là "SENT"
    Và tổng số lần gọi send là 2
