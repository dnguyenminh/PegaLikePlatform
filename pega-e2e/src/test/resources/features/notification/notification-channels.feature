# language: vi
@api @notification
Tính năng: Notification Service — Email, SMS, Push, In-App
  Là một BPM Platform
  Tôi muốn gửi notifications qua nhiều kênh
  Để thông báo cho stakeholders về case events

  Tình huống: Gửi email notification từ template
    Cho hệ thống đã có NotificationTemplate "LoanApproved" channel EMAIL
    Khi case được resolve với status "Resolved-Completed"
    Thì notification instance được tạo với channel EMAIL
    Và subject và body được render từ template với case data

  Tình huống: Template variable resolution từ case data
    Cho template có variable "{{.Customer.Name}}" và "{{.CaseId}}"
    Và case có Customer.Name = "Nguyen Van A" và CaseId = "C-10001"
    Khi notification được render
    Thì body chứa "Nguyen Van A" và "C-10001"

  Tình huống: In-App notification hiển thị cho operator
    Cho notification channel IN_APP gửi cho operator "operator001"
    Khi operator "operator001" lấy danh sách notifications
    Thì danh sách chứa notification mới
    Và notification có status PENDING

  Tình huống: Mark notification as read
    Cho operator có notification IN_APP chưa đọc
    Khi operator mark notification as read
    Thì notification có status READ

  Tình huống: Notification retry khi gửi thất bại
    Cho email server không khả dụng
    Khi notification được gửi
    Thì hệ thống retry tối đa 3 lần
    Và sau 3 lần thất bại status chuyển thành FAILED
