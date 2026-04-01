# language: vi
@ui @designer @access-setting
Tính năng: Thiết kế Access Setting trong Dev Studio
  Là một System Architect, tôi muốn cấu hình Access Setting cho security

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Access Setting Designer và thấy form
    Khi tôi điều hướng đến trang "Access Setting" Designer
    Thì tôi thấy form cấu hình security

  Tình huống: Tạo Access Setting mới
    Cho tôi đang ở "Access Setting" Designer
    Khi tôi điền các trường: settingName, settingValue
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Access Setting" được lưu thành công

  Tình huống: Chỉnh sửa Access Setting đã tồn tại
    Cho đã có "Access Setting" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "Access Setting" Designer
    Khi tôi để trống trường bắt buộc
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
