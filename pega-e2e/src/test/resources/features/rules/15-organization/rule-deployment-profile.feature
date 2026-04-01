# language: vi
@ui @designer @deployment-profile
Tính năng: Thiết kế Deployment Profile trong Dev Studio
  Là một System Architect, tôi muốn quản lý Deployment Profile

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Deployment Profile Designer và thấy form
    Khi tôi điều hướng đến trang "Deployment Profile" Designer
    Thì tôi thấy form cấu hình "Deployment Profile"

  Tình huống: Tạo Deployment Profile mới
    Khi tôi điền các trường: profileName, targetEnv
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Deployment Profile" được lưu thành công

  Tình huống: Chỉnh sửa Deployment Profile đã tồn tại
    Cho đã có "Deployment Profile" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
