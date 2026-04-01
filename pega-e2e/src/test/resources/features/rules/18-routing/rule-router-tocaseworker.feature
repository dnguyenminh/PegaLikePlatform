# language: vi
@ui @designer @routing
Tính năng: Thiết kế Router To CaseWorker trong Dev Studio
  Là một System Architect, tôi muốn quản lý Router To CaseWorker

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Router To CaseWorker Designer và thấy form
    Khi tôi điều hướng đến trang "Router To CaseWorker" Designer
    Thì tôi thấy form cấu hình "Router To CaseWorker"

  Tình huống: Tạo Router To CaseWorker mới
    Khi tôi điền các trường: operatorExpression
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Router To CaseWorker" được lưu thành công

  Tình huống: Chỉnh sửa Router To CaseWorker đã tồn tại
    Cho đã có "Router To CaseWorker" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
