# language: vi
@ui @designer @ui
Tính năng: Thiết kế UI Component (DX) trong Dev Studio
  Là một System Architect, tôi muốn quản lý UI Component (DX)

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở UI Component (DX) Designer và thấy form
    Khi tôi điều hướng đến trang "UI Component (DX)" Designer
    Thì tôi thấy form cấu hình "UI Component (DX)"

  Tình huống: Tạo UI Component (DX) mới
    Khi tôi điền các trường: componentName, props, events
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "UI Component (DX)" được lưu thành công

  Tình huống: Chỉnh sửa UI Component (DX) đã tồn tại
    Cho đã có "UI Component (DX)" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
