# language: vi
@ui @designer @admin
Tính năng: Thiết kế Service Package trong Dev Studio
  Là một System Architect, tôi muốn quản lý Service Package

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Service Package Designer và thấy form
    Khi tôi điều hướng đến trang "Service Package" Designer
    Thì tôi thấy form cấu hình "Service Package"

  Tình huống: Tạo Service Package mới
    Cho tôi đang ở "Service Package" Designer
    Khi tôi điền các trường: packageName, basePath, auth
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Service Package" được lưu thành công

  Tình huống: Chỉnh sửa Service Package đã tồn tại
    Cho đã có "Service Package" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
