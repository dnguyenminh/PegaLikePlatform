# language: vi
@ui @designer @admin-system-settings
Tính năng: Thiết kế System Settings (DSS) trong Dev Studio
  Là một System Architect, tôi muốn quản lý System Settings (DSS)

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở System Settings (DSS) Designer và thấy form
    Khi tôi điều hướng đến trang "System Settings (DSS)" Designer
    Thì tôi thấy form cấu hình "System Settings (DSS)"

  Tình huống: Tạo System Settings (DSS) mới
    Cho tôi đang ở "System Settings (DSS)" Designer
    Khi tôi điền các trường: settingPurpose, settingName, value, valueType
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "System Settings (DSS)" được lưu thành công

  Tình huống: Chỉnh sửa System Settings (DSS) đã tồn tại
    Cho đã có "System Settings (DSS)" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "System Settings (DSS)" Designer
    Khi tôi để trống trường bắt buộc
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
