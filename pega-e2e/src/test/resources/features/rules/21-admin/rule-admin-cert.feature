# language: vi
@ui @designer @admin
Tính năng: Thiết kế Certificate trong Dev Studio
  Là một System Architect, tôi muốn quản lý Certificate

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Certificate Designer và thấy form
    Khi tôi điều hướng đến trang "Certificate" Designer
    Thì tôi thấy form cấu hình "Certificate"

  Tình huống: Tạo Certificate mới
    Cho tôi đang ở "Certificate" Designer
    Khi tôi điền các trường: certName, keyStore, alias
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Certificate" được lưu thành công

  Tình huống: Chỉnh sửa Certificate đã tồn tại
    Cho đã có "Certificate" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
