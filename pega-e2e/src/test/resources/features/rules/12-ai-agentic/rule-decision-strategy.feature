# language: vi
@ui @designer @decision-strategy
Tính năng: Thiết kế Decision Strategy trong Dev Studio
  Là một System Architect, tôi muốn quản lý Decision Strategy

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Decision Strategy Designer và thấy form
    Khi tôi điều hướng đến trang "Decision Strategy" Designer
    Thì tôi thấy form cấu hình "Decision Strategy"

  Tình huống: Tạo Decision Strategy mới
    Cho tôi đang ở "Decision Strategy" Designer
    Khi tôi điền các trường: components pipeline, prioritization
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Decision Strategy" được lưu thành công

  Tình huống: Chỉnh sửa Decision Strategy đã tồn tại
    Cho đã có "Decision Strategy" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "Decision Strategy" Designer
    Khi tôi để trống trường bắt buộc
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
