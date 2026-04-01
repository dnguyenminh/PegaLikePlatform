# language: vi
@ui @designer @access-attribute
Tính năng: Thiết kế Access Attribute trong Dev Studio
  Là một System Architect, tôi muốn cấu hình Access Attribute cho security

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Access Attribute Designer và thấy form
    Khi tôi điều hướng đến trang "Access Attribute" Designer
    Thì tôi thấy form cấu hình security

  Tình huống: Tạo Access Attribute mới
    Cho tôi đang ở "Access Attribute" Designer
    Khi tôi điền các trường: attributeName, attributeType
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Access Attribute" được lưu thành công

  Tình huống: Chỉnh sửa Access Attribute đã tồn tại
    Cho đã có "Access Attribute" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "Access Attribute" Designer
    Khi tôi để trống trường bắt buộc
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
