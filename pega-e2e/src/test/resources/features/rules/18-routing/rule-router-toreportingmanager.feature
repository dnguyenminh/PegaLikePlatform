# language: vi
@ui @designer @routing
Tính năng: Thiết kế Router To Manager trong Dev Studio
  Là một System Architect, tôi muốn quản lý Router To Manager

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Router To Manager Designer và thấy form
    Khi tôi điều hướng đến trang "Router To Manager" Designer
    Thì tôi thấy form cấu hình "Router To Manager"

  Tình huống: Tạo Router To Manager mới
    Khi tôi điền các trường: managerLevel
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Router To Manager" được lưu thành công

  Tình huống: Chỉnh sửa Router To Manager đã tồn tại
    Cho đã có "Router To Manager" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
