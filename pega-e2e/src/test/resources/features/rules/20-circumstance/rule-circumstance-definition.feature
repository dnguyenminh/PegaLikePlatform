# language: vi
@ui @designer @circumstance-definition
Tính năng: Thiết kế Circumstance Definition trong Dev Studio
  Là một System Architect, tôi muốn quản lý Circumstance Definition

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Circumstance Definition Designer và thấy form
    Khi tôi điều hướng đến trang "Circumstance Definition" Designer
    Thì tôi thấy form cấu hình "Circumstance Definition"

  Tình huống: Tạo Circumstance Definition mới
    Cho tôi đang ở "Circumstance Definition" Designer
    Khi tôi điền các trường: propertyName, operator, value
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Circumstance Definition" được lưu thành công

  Tình huống: Chỉnh sửa Circumstance Definition đã tồn tại
    Cho đã có "Circumstance Definition" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "Circumstance Definition" Designer
    Khi tôi để trống trường bắt buộc
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
