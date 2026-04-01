# language: vi
@ui @designer @admin
Tính năng: Thiết kế Email Account trong Dev Studio
  Là một System Architect, tôi muốn quản lý Email Account

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Email Account Designer và thấy form
    Khi tôi điều hướng đến trang "Email Account" Designer
    Thì tôi thấy form cấu hình "Email Account"

  Tình huống: Tạo Email Account mới
    Cho tôi đang ở "Email Account" Designer
    Khi tôi điền các trường: emailAddress, smtpHost, port, useTls
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Email Account" được lưu thành công

  Tình huống: Chỉnh sửa Email Account đã tồn tại
    Cho đã có "Email Account" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
