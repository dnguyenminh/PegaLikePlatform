# language: vi
@ui @designer @admin
Tính năng: Thiết kế JMS Transport trong Dev Studio
  Là một System Architect, tôi muốn quản lý JMS Transport

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở JMS Transport Designer và thấy form
    Khi tôi điều hướng đến trang "JMS Transport" Designer
    Thì tôi thấy form cấu hình "JMS Transport"

  Tình huống: Tạo JMS Transport mới
    Cho tôi đang ở "JMS Transport" Designer
    Khi tôi điền các trường: jmsHost, port, connectionFactory
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "JMS Transport" được lưu thành công

  Tình huống: Chỉnh sửa JMS Transport đã tồn tại
    Cho đã có "JMS Transport" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
