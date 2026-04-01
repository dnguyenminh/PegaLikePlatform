# language: vi
@ui @designer @declare-onchange
Tính năng: Thiết kế Declare OnChange trong Dev Studio
  Là một System Architect, tôi muốn quản lý Declare OnChange

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Declare OnChange Designer và thấy form
    Khi tôi điều hướng đến trang "Declare OnChange" Designer
    Thì tôi thấy form cấu hình "Declare OnChange"

  Tình huống: Tạo Declare OnChange mới
    Cho tôi đang ở "Declare OnChange" Designer
    Khi tôi điền các trường: monitoredProperty, actions list
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Declare OnChange" được lưu thành công

  Tình huống: Chỉnh sửa Declare OnChange đã tồn tại
    Cho đã có "Declare OnChange" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "Declare OnChange" Designer
    Khi tôi để trống trường bắt buộc
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
