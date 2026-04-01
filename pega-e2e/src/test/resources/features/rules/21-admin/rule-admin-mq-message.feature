# language: vi
@ui @designer @admin
Tính năng: Thiết kế MQ Message trong Dev Studio
  Là một System Architect, tôi muốn quản lý MQ Message

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở MQ Message Designer và thấy form
    Khi tôi điều hướng đến trang "MQ Message" Designer
    Thì tôi thấy form cấu hình "MQ Message"

  Tình huống: Tạo MQ Message mới
    Cho tôi đang ở "MQ Message" Designer
    Khi tôi điền các trường: messageFormat, encoding
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "MQ Message" được lưu thành công

  Tình huống: Chỉnh sửa MQ Message đã tồn tại
    Cho đã có "MQ Message" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
