# language: vi
@ui @designer @access-deny
Tính năng: Thiết kế Access Deny Rule trong Dev Studio
  Là một System Architect, tôi muốn cấu hình Access Deny Rule cho security

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Access Deny Rule Designer và thấy form
    Khi tôi điều hướng đến trang "Access Deny Rule" Designer
    Thì tôi thấy form cấu hình security

  Tình huống: Tạo Access Deny Rule mới
    Cho tôi đang ở "Access Deny Rule" Designer
    Khi tôi điền các trường: className, deniedActions list
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Access Deny Rule" được lưu thành công

  Tình huống: Chỉnh sửa Access Deny Rule đã tồn tại
    Cho đã có "Access Deny Rule" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "Access Deny Rule" Designer
    Khi tôi để trống trường bắt buộc
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
