# language: vi
@ui @designer @admin
Tính năng: Thiết kế Requestor Pool trong Dev Studio
  Là một System Architect, tôi muốn quản lý Requestor Pool

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Requestor Pool Designer và thấy form
    Khi tôi điều hướng đến trang "Requestor Pool" Designer
    Thì tôi thấy form cấu hình "Requestor Pool"

  Tình huống: Tạo Requestor Pool mới
    Cho tôi đang ở "Requestor Pool" Designer
    Khi tôi điền các trường: poolSize, timeout
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Requestor Pool" được lưu thành công

  Tình huống: Chỉnh sửa Requestor Pool đã tồn tại
    Cho đã có "Requestor Pool" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
