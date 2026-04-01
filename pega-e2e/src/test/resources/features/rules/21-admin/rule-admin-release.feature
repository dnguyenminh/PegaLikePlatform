# language: vi
@ui @designer @admin
Tính năng: Thiết kế Release trong Dev Studio
  Là một System Architect, tôi muốn quản lý Release

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Release Designer và thấy form
    Khi tôi điều hướng đến trang "Release" Designer
    Thì tôi thấy form cấu hình "Release"

  Tình huống: Tạo Release mới
    Cho tôi đang ở "Release" Designer
    Khi tôi điền các trường: releaseName, version, rulesets
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Release" được lưu thành công

  Tình huống: Chỉnh sửa Release đã tồn tại
    Cho đã có "Release" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
