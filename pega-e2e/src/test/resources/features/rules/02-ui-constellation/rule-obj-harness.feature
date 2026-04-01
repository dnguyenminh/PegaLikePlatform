# language: vi
@ui @designer @ui
Tính năng: Thiết kế Harness (Obj) trong Dev Studio
  Là một System Architect, tôi muốn quản lý Harness (Obj)

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Harness (Obj) Designer và thấy form
    Khi tôi điều hướng đến trang "Harness (Obj)" Designer
    Thì tôi thấy form cấu hình "Harness (Obj)"

  Tình huống: Tạo Harness (Obj) mới
    Khi tôi điền các trường: harnessType, layout, sections
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Harness (Obj)" được lưu thành công

  Tình huống: Chỉnh sửa Harness (Obj) đã tồn tại
    Cho đã có "Harness (Obj)" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
