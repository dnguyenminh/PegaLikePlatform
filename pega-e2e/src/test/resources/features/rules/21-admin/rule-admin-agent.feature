# language: vi
@ui @designer @admin
Tính năng: Thiết kế Agent Schedule trong Dev Studio
  Là một System Architect, tôi muốn quản lý Agent Schedule

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Agent Schedule Designer và thấy form
    Khi tôi điều hướng đến trang "Agent Schedule" Designer
    Thì tôi thấy form cấu hình "Agent Schedule"

  Tình huống: Tạo Agent Schedule mới
    Cho tôi đang ở "Agent Schedule" Designer
    Khi tôi điền các trường: agentName, schedule, activity
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Agent Schedule" được lưu thành công

  Tình huống: Chỉnh sửa Agent Schedule đã tồn tại
    Cho đã có "Agent Schedule" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
