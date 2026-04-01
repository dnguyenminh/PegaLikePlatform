# language: vi
@ui @designer @decision
Tính năng: Thiết kế Decision Context trong Dev Studio
  Là một System Architect, tôi muốn quản lý Decision Context

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Decision Context Designer và thấy form
    Khi tôi điều hướng đến trang "Decision Context" Designer
    Thì tôi thấy form cấu hình "Decision Context"

  Tình huống: Tạo Decision Context mới
    Khi tôi điền các trường: contextClass, properties
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Decision Context" được lưu thành công

  Tình huống: Chỉnh sửa Decision Context đã tồn tại
    Cho đã có "Decision Context" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
