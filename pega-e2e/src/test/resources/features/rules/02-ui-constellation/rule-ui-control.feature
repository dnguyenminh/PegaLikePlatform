# language: vi
@ui @designer @ui
Tính năng: Thiết kế UI Control trong Dev Studio
  Là một System Architect, tôi muốn quản lý UI Control

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở UI Control Designer và thấy form
    Khi tôi điều hướng đến trang "UI Control" Designer
    Thì tôi thấy form cấu hình "UI Control"

  Tình huống: Tạo UI Control mới
    Khi tôi điền các trường: controlType, componentSource
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "UI Control" được lưu thành công

  Tình huống: Chỉnh sửa UI Control đã tồn tại
    Cho đã có "UI Control" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
