# language: vi
@ui @designer @async-queueprocessor
Tính năng: Thiết kế Queue Processor trong Dev Studio
  Là một System Architect, tôi muốn quản lý Queue Processor

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Queue Processor Designer và thấy form
    Khi tôi điều hướng đến trang "Queue Processor" Designer
    Thì tôi thấy form cấu hình "Queue Processor"

  Tình huống: Tạo Queue Processor mới
    Cho tôi đang ở "Queue Processor" Designer
    Khi tôi điền các trường: queueType, maxRetries, dlqActivity
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Queue Processor" được lưu thành công

  Tình huống: Chỉnh sửa Queue Processor đã tồn tại
    Cho đã có "Queue Processor" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "Queue Processor" Designer
    Khi tôi để trống trường bắt buộc
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
