# language: vi
@ui @designer @decision
Tính năng: Thiết kế Predictive Model trong Dev Studio
  Là một System Architect, tôi muốn quản lý Predictive Model

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Predictive Model Designer và thấy form
    Khi tôi điều hướng đến trang "Predictive Model" Designer
    Thì tôi thấy form cấu hình "Predictive Model"

  Tình huống: Tạo Predictive Model mới
    Khi tôi điền các trường: modelType, predictors, pmml
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Predictive Model" được lưu thành công

  Tình huống: Chỉnh sửa Predictive Model đã tồn tại
    Cho đã có "Predictive Model" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
