# language: vi
@ui @designer @declarative
Tính năng: Thiết kế Declare Collection trong Dev Studio
  Là một System Architect, tôi muốn quản lý Declare Collection

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Declare Collection Designer và thấy form
    Khi tôi điều hướng đến trang "Declare Collection" Designer
    Thì tôi thấy form cấu hình "Declare Collection"

  Tình huống: Tạo Declare Collection mới
    Khi tôi điền các trường: collectionSteps, preamble
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Declare Collection" được lưu thành công

  Tình huống: Chỉnh sửa Declare Collection đã tồn tại
    Cho đã có "Declare Collection" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
