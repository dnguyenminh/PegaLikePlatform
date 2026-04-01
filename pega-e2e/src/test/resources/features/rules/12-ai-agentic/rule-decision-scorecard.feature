# language: vi
@ui @designer @decision
Tính năng: Thiết kế Scorecard trong Dev Studio
  Là một System Architect, tôi muốn quản lý Scorecard

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Scorecard Designer và thấy form
    Khi tôi điều hướng đến trang "Scorecard" Designer
    Thì tôi thấy form cấu hình "Scorecard"

  Tình huống: Tạo Scorecard mới
    Khi tôi điền các trường: predictors, scoreRanges
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Scorecard" được lưu thành công

  Tình huống: Chỉnh sửa Scorecard đã tồn tại
    Cho đã có "Scorecard" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
