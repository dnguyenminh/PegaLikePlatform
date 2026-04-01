# language: vi
@ui @designer @admin
Tính năng: Thiết kế System Settings trong Dev Studio
  Là một System Architect, tôi muốn quản lý System Settings

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở System Settings Designer và thấy form
    Khi tôi điều hướng đến trang "System Settings" Designer
    Thì tôi thấy form cấu hình "System Settings"

  Tình huống: Tạo System Settings mới
    Cho tôi đang ở "System Settings" Designer
    Khi tôi điền các trường: settingName, value
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "System Settings" được lưu thành công

  Tình huống: Chỉnh sửa System Settings đã tồn tại
    Cho đã có "System Settings" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
