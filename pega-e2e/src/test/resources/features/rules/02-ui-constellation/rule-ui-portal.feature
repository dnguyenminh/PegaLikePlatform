# language: vi
@ui @designer @ui
Tính năng: Thiết kế UI Portal trong Dev Studio
  Là một System Architect, tôi muốn quản lý UI Portal

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở UI Portal Designer và thấy form
    Khi tôi điều hướng đến trang "UI Portal" Designer
    Thì tôi thấy form cấu hình "UI Portal"

  Tình huống: Tạo UI Portal mới
    Khi tôi điền các trường: portalName, menu, landingPage
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "UI Portal" được lưu thành công

  Tình huống: Chỉnh sửa UI Portal đã tồn tại
    Cho đã có "UI Portal" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
