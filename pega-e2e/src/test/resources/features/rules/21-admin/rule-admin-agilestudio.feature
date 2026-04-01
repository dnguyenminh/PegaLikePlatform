# language: vi
@ui @designer @admin
Tính năng: Thiết kế Agile Studio Config trong Dev Studio
  Là một System Architect, tôi muốn quản lý Agile Studio Config

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Agile Studio Config Designer và thấy form
    Khi tôi điều hướng đến trang "Agile Studio Config" Designer
    Thì tôi thấy form cấu hình "Agile Studio Config"

  Tình huống: Tạo Agile Studio Config mới
    Cho tôi đang ở "Agile Studio Config" Designer
    Khi tôi điền các trường: projectName, sprintConfig
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Agile Studio Config" được lưu thành công

  Tình huống: Chỉnh sửa Agile Studio Config đã tồn tại
    Cho đã có "Agile Studio Config" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
