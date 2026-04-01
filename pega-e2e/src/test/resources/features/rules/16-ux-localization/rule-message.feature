# language: vi
@ui @designer @ux
Tính năng: Thiết kế Message trong Dev Studio
  Là một System Architect, tôi muốn quản lý Message

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Message Designer và thấy form
    Khi tôi điều hướng đến trang "Message" Designer
    Thì tôi thấy form cấu hình "Message"

  Tình huống: Tạo Message mới
    Khi tôi điền các trường: messageKey, messageText, category
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Message" được lưu thành công

  Tình huống: Chỉnh sửa Message đã tồn tại
    Cho đã có "Message" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
