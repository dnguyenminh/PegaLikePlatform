# language: vi
@ui @designer @case
Tính năng: Thiết kế SLA (Legacy) trong Dev Studio
  Là một System Architect, tôi muốn quản lý SLA (Legacy)

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở SLA (Legacy) Designer và thấy form
    Khi tôi điều hướng đến trang "SLA (Legacy)" Designer
    Thì tôi thấy form cấu hình "SLA (Legacy)"

  Tình huống: Tạo SLA (Legacy) mới
    Khi tôi điền các trường: goal, deadline, escalation
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "SLA (Legacy)" được lưu thành công

  Tình huống: Chỉnh sửa SLA (Legacy) đã tồn tại
    Cho đã có "SLA (Legacy)" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
