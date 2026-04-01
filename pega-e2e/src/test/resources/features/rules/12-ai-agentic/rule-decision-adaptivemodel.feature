# language: vi
@ui @designer @decision-adaptivemodel
Tính năng: Thiết kế Adaptive Model trong Dev Studio
  Là một System Architect, tôi muốn quản lý Adaptive Model

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Adaptive Model Designer và thấy form
    Khi tôi điều hướng đến trang "Adaptive Model" Designer
    Thì tôi thấy form cấu hình "Adaptive Model"

  Tình huống: Tạo Adaptive Model mới
    Cho tôi đang ở "Adaptive Model" Designer
    Khi tôi điền các trường: predictors, outcomes, modelType
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Adaptive Model" được lưu thành công

  Tình huống: Chỉnh sửa Adaptive Model đã tồn tại
    Cho đã có "Adaptive Model" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "Adaptive Model" Designer
    Khi tôi để trống trường bắt buộc
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
