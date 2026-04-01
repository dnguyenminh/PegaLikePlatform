# language: vi
@ui @designer @organization
Tính năng: Thiết kế Organization trong Dev Studio
  Là một System Architect, tôi muốn quản lý Organization

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Organization Designer và thấy form
    Khi tôi điều hướng đến trang "Organization" Designer
    Thì tôi thấy form cấu hình "Organization"

  Tình huống: Tạo Organization mới
    Khi tôi điền các trường: orgName, units
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Organization" được lưu thành công

  Tình huống: Chỉnh sửa Organization đã tồn tại
    Cho đã có "Organization" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
