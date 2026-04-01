# language: vi
@ui @designer @declare-index
Tính năng: Thiết kế Declare Index trong Dev Studio
  Là một System Architect, tôi muốn quản lý Declare Index

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Declare Index Designer và thấy form
    Khi tôi điều hướng đến trang "Declare Index" Designer
    Thì tôi thấy form cấu hình "Declare Index"

  Tình huống: Tạo Declare Index mới
    Cho tôi đang ở "Declare Index" Designer
    Khi tôi điền các trường: targetClass, indexedProperties, indexType
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Declare Index" được lưu thành công

  Tình huống: Chỉnh sửa Declare Index đã tồn tại
    Cho đã có "Declare Index" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "Declare Index" Designer
    Khi tôi để trống trường bắt buộc
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
