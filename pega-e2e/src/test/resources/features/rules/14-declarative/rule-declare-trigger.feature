# language: vi
@ui @designer @declare-trigger
Tính năng: Thiết kế Declare Trigger trong Dev Studio
  Là một System Architect, tôi muốn quản lý Declare Trigger

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Declare Trigger Designer và thấy form
    Khi tôi điều hướng đến trang "Declare Trigger" Designer
    Thì tôi thấy form cấu hình "Declare Trigger"

  Tình huống: Tạo Declare Trigger mới
    Cho tôi đang ở "Declare Trigger" Designer
    Khi tôi điền các trường: triggerEvent, targetClass, actionType
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Declare Trigger" được lưu thành công

  Tình huống: Chỉnh sửa Declare Trigger đã tồn tại
    Cho đã có "Declare Trigger" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "Declare Trigger" Designer
    Khi tôi để trống trường bắt buộc
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
