# language: vi
@ui @designer @access-role-obj
Tính năng: Thiết kế Access Role Object trong Dev Studio
  Là một System Architect, tôi muốn quản lý Access Role Object

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Access Role Object Designer và thấy form
    Khi tôi điều hướng đến trang "Access Role Object" Designer
    Thì tôi thấy form cấu hình "Access Role Object"

  Tình huống: Tạo Access Role Object mới
    Cho tôi đang ở "Access Role Object" Designer
    Khi tôi điền các trường: permissions matrix (read/write/delete/execute)
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Access Role Object" được lưu thành công

  Tình huống: Chỉnh sửa Access Role Object đã tồn tại
    Cho đã có "Access Role Object" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "Access Role Object" Designer
    Khi tôi để trống trường bắt buộc
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
