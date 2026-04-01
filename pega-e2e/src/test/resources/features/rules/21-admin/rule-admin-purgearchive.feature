# language: vi
@ui @designer @admin
Tính năng: Thiết kế Purge Archive trong Dev Studio
  Là một System Architect, tôi muốn quản lý Purge Archive

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Purge Archive Designer và thấy form
    Khi tôi điều hướng đến trang "Purge Archive" Designer
    Thì tôi thấy form cấu hình "Purge Archive"

  Tình huống: Tạo Purge Archive mới
    Cho tôi đang ở "Purge Archive" Designer
    Khi tôi điền các trường: retentionDays, archiveStrategy
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Purge Archive" được lưu thành công

  Tình huống: Chỉnh sửa Purge Archive đã tồn tại
    Cho đã có "Purge Archive" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
