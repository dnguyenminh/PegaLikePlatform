# language: vi
@ui @designer @access-when
Tính năng: Thiết kế Access When Rule trong Dev Studio
  Là một System Architect, tôi muốn cấu hình Access When Rule cho security

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Access When Rule Designer và thấy form
    Khi tôi điều hướng đến trang "Access When Rule" Designer
    Thì tôi thấy form cấu hình security

  Tình huống: Tạo Access When Rule mới
    Cho tôi đang ở "Access When Rule" Designer
    Khi tôi điền các trường: conditions, logicString
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Access When Rule" được lưu thành công

  Tình huống: Chỉnh sửa Access When Rule đã tồn tại
    Cho đã có "Access When Rule" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "Access When Rule" Designer
    Khi tôi để trống trường bắt buộc
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
