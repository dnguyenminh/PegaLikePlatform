# language: vi
@ui @designer @admin
Tính năng: Thiết kế MQ Server trong Dev Studio
  Là một System Architect, tôi muốn quản lý MQ Server

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở MQ Server Designer và thấy form
    Khi tôi điều hướng đến trang "MQ Server" Designer
    Thì tôi thấy form cấu hình "MQ Server"

  Tình huống: Tạo MQ Server mới
    Cho tôi đang ở "MQ Server" Designer
    Khi tôi điền các trường: host, port, queueManager
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "MQ Server" được lưu thành công

  Tình huống: Chỉnh sửa MQ Server đã tồn tại
    Cho đã có "MQ Server" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
