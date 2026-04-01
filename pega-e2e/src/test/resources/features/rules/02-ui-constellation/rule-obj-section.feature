# language: vi
@ui @designer @ui
Tính năng: Thiết kế Section (Obj) trong Dev Studio
  Là một System Architect, tôi muốn quản lý Section (Obj)

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Section (Obj) Designer và thấy form
    Khi tôi điều hướng đến trang "Section (Obj)" Designer
    Thì tôi thấy form cấu hình "Section (Obj)"

  Tình huống: Tạo Section (Obj) mới
    Khi tôi điền các trường: sectionFormat, layout, fields
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Section (Obj)" được lưu thành công

  Tình huống: Chỉnh sửa Section (Obj) đã tồn tại
    Cho đã có "Section (Obj)" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
