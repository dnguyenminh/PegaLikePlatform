# language: vi
@ui @designer @admin
Tính năng: Thiết kế Database Name trong Dev Studio
  Là một System Architect, tôi muốn quản lý Database Name

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Database Name Designer và thấy form
    Khi tôi điều hướng đến trang "Database Name" Designer
    Thì tôi thấy form cấu hình "Database Name"

  Tình huống: Tạo Database Name mới
    Cho tôi đang ở "Database Name" Designer
    Khi tôi điền các trường: dbName, driverClass, connectionUrl
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Database Name" được lưu thành công

  Tình huống: Chỉnh sửa Database Name đã tồn tại
    Cho đã có "Database Name" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
