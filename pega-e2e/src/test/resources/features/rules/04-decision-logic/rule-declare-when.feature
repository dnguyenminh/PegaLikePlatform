# language: vi
@ui @designer @declarative
Tính năng: Thiết kế Declare When trong Dev Studio
  Là một System Architect, tôi muốn quản lý Declare When

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Declare When Designer và thấy form
    Khi tôi điều hướng đến trang "Declare When" Designer
    Thì tôi thấy form cấu hình "Declare When"

  Tình huống: Tạo Declare When mới
    Khi tôi điền các trường: conditions, logicString
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Declare When" được lưu thành công

  Tình huống: Chỉnh sửa Declare When đã tồn tại
    Cho đã có "Declare When" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
