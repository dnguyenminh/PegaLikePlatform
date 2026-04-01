# language: vi
@ui @designer @access-role-name
Tính năng: Thiết kế Access Role Name trong Dev Studio
  Là một System Architect, tôi muốn cấu hình Access Role Name cho security

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Access Role Name Designer và thấy form
    Khi tôi điều hướng đến trang "Access Role Name" Designer
    Thì tôi thấy form cấu hình security

  Tình huống: Tạo Access Role Name mới
    Cho tôi đang ở "Access Role Name" Designer
    Khi tôi điền các trường: roleName, description, parentRole
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Access Role Name" được lưu thành công

  Tình huống: Chỉnh sửa Access Role Name đã tồn tại
    Cho đã có "Access Role Name" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "Access Role Name" Designer
    Khi tôi để trống trường bắt buộc
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
