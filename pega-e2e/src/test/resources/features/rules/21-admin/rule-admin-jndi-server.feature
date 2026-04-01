# language: vi
@ui @designer @admin
Tính năng: Thiết kế JNDI Server trong Dev Studio
  Là một System Architect, tôi muốn quản lý JNDI Server

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở JNDI Server Designer và thấy form
    Khi tôi điều hướng đến trang "JNDI Server" Designer
    Thì tôi thấy form cấu hình "JNDI Server"

  Tình huống: Tạo JNDI Server mới
    Cho tôi đang ở "JNDI Server" Designer
    Khi tôi điền các trường: serverUrl, contextFactory
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "JNDI Server" được lưu thành công

  Tình huống: Chỉnh sửa JNDI Server đã tồn tại
    Cho đã có "JNDI Server" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
