# language: vi
@ui @designer @ui
Tính năng: Thiết kế UI Template trong Dev Studio
  Là một System Architect, tôi muốn quản lý UI Template

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở UI Template Designer và thấy form
    Khi tôi điều hướng đến trang "UI Template" Designer
    Thì tôi thấy form cấu hình "UI Template"

  Tình huống: Tạo UI Template mới
    Khi tôi điền các trường: templateName, regions
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "UI Template" được lưu thành công

  Tình huống: Chỉnh sửa UI Template đã tồn tại
    Cho đã có "UI Template" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
