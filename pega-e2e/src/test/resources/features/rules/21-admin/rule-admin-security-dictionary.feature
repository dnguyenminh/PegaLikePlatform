# language: vi
@ui @designer @admin
Tính năng: Thiết kế Security Dictionary trong Dev Studio
  Là một System Architect, tôi muốn quản lý Security Dictionary

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Security Dictionary Designer và thấy form
    Khi tôi điều hướng đến trang "Security Dictionary" Designer
    Thì tôi thấy form cấu hình "Security Dictionary"

  Tình huống: Tạo Security Dictionary mới
    Cho tôi đang ở "Security Dictionary" Designer
    Khi tôi điền các trường: dictionaryName, patterns
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Security Dictionary" được lưu thành công

  Tình huống: Chỉnh sửa Security Dictionary đã tồn tại
    Cho đã có "Security Dictionary" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
