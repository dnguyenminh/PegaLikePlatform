# language: vi
@ui @designer @deployment-pipeline
Tính năng: Thiết kế Deployment Pipeline trong Dev Studio
  Là một System Architect, tôi muốn quản lý Deployment Pipeline

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Deployment Pipeline Designer và thấy form
    Khi tôi điều hướng đến trang "Deployment Pipeline" Designer
    Thì tôi thấy form cấu hình "Deployment Pipeline"

  Tình huống: Tạo Deployment Pipeline mới
    Khi tôi điền các trường: stages, environments
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Deployment Pipeline" được lưu thành công

  Tình huống: Chỉnh sửa Deployment Pipeline đã tồn tại
    Cho đã có "Deployment Pipeline" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
