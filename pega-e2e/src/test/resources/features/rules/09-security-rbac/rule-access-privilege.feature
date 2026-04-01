# language: vi
@ui @designer @privilege
Tính năng: Thiết kế Privilege trong Dev Studio
  Là một System Architect, tôi muốn cấu hình Privilege cho security

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Privilege Designer và thấy form
    Khi tôi điều hướng đến trang "Privilege" Designer
    Thì tôi thấy form cấu hình security

  Tình huống: Tạo Privilege mới
    Cho tôi đang ở "Privilege" Designer
    Khi tôi điền các trường: privilegeName, description
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Privilege" được lưu thành công

  Tình huống: Chỉnh sửa Privilege đã tồn tại
    Cho đã có "Privilege" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "Privilege" Designer
    Khi tôi để trống trường bắt buộc
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
