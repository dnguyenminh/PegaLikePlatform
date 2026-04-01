# language: vi
@ui @designer @organization
Tính năng: Thiết kế Organization Unit trong Dev Studio
  Là một System Architect, tôi muốn quản lý Organization Unit

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Organization Unit Designer và thấy form
    Khi tôi điều hướng đến trang "Organization Unit" Designer
    Thì tôi thấy form cấu hình "Organization Unit"

  Tình huống: Tạo Organization Unit mới
    Khi tôi điền các trường: unitName, manager
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Organization Unit" được lưu thành công

  Tình huống: Chỉnh sửa Organization Unit đã tồn tại
    Cho đã có "Organization Unit" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
