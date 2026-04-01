# language: vi
@ui @designer @admin
Tính năng: Thiết kế Dictionary trong Dev Studio
  Là một System Architect, tôi muốn quản lý Dictionary

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Dictionary Designer và thấy form
    Khi tôi điều hướng đến trang "Dictionary" Designer
    Thì tôi thấy form cấu hình "Dictionary"

  Tình huống: Tạo Dictionary mới
    Cho tôi đang ở "Dictionary" Designer
    Khi tôi điền các trường: dictionaryName, entries
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Dictionary" được lưu thành công

  Tình huống: Chỉnh sửa Dictionary đã tồn tại
    Cho đã có "Dictionary" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
