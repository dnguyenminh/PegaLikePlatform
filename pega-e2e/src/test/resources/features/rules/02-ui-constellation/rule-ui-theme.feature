# language: vi
@ui @designer @ui-theme
Tính năng: Thiết kế UI Theme trong Dev Studio
  Là một System Architect, tôi muốn quản lý UI Theme

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở UI Theme Designer và thấy form
    Khi tôi điều hướng đến trang "UI Theme" Designer
    Thì tôi thấy form cấu hình "UI Theme"

  Tình huống: Tạo UI Theme mới
    Cho tôi đang ở "UI Theme" Designer
    Khi tôi điền các trường: colors, typography, spacing, logoUrl
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "UI Theme" được lưu thành công

  Tình huống: Chỉnh sửa UI Theme đã tồn tại
    Cho đã có "UI Theme" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "UI Theme" Designer
    Khi tôi để trống trường bắt buộc
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
