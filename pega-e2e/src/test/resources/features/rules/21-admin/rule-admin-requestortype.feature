# language: vi
@ui @designer @admin
Tính năng: Thiết kế Requestor Type trong Dev Studio
  Là một System Architect, tôi muốn quản lý Requestor Type

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Requestor Type Designer và thấy form
    Khi tôi điều hướng đến trang "Requestor Type" Designer
    Thì tôi thấy form cấu hình "Requestor Type"

  Tình huống: Tạo Requestor Type mới
    Cho tôi đang ở "Requestor Type" Designer
    Khi tôi điền các trường: typeName, startActivity
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Requestor Type" được lưu thành công

  Tình huống: Chỉnh sửa Requestor Type đã tồn tại
    Cho đã có "Requestor Type" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
