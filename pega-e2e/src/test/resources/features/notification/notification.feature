# language: vi
@api @notification
Tính năng: Notification Service
  Là một BPM Platform
  Tôi muốn gửi thông báo đáng tin cậy
  Để user nhận được thông tin kịp thời

  # Property 27: Notification Template Render Idempotence
  Tình huống: Render template nhiều lần cho cùng kết quả
    Cho hệ thống có notification template "LoanApproved" với variables
    Và case data cố định với CustomerName "Nguyen Van A" và LoanAmount "500000000"
    Khi tôi render template "LoanApproved" lần 1
    Và tôi render template "LoanApproved" lần 2
    Thì kết quả render lần 1 và lần 2 giống nhau

  # Property 28: Notification Retry Bound
  Tình huống: Gửi thất bại retry tối đa 3 lần rồi FAILED
    Cho hệ thống có notification gửi đến địa chỉ không tồn tại
    Khi notification được gửi và thất bại
    Thì hệ thống retry tối đa 3 lần
    Và sau 3 lần thất bại status là "FAILED"
    Và tổng số lần gọi send không quá 4
