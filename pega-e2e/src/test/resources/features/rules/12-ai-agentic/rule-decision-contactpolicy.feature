# language: vi
@ui @designer @decision
Tính năng: Thiết kế Contact Policy trong Dev Studio
  Là một System Architect, tôi muốn quản lý Contact Policy

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Contact Policy Designer và thấy form
    Khi tôi điều hướng đến trang "Contact Policy" Designer
    Thì tôi thấy form cấu hình "Contact Policy"

  Tình huống: Tạo Contact Policy mới
    Khi tôi điền các trường: policyName, channels, limits
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Contact Policy" được lưu thành công

  Tình huống: Chỉnh sửa Contact Policy đã tồn tại
    Cho đã có "Contact Policy" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
