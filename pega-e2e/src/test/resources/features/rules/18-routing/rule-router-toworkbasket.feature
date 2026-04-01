# language: vi
@ui @designer @routing
Tính năng: Thiết kế Router To Workbasket trong Dev Studio
  Là một System Architect, tôi muốn quản lý Router To Workbasket

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Router To Workbasket Designer và thấy form
    Khi tôi điều hướng đến trang "Router To Workbasket" Designer
    Thì tôi thấy form cấu hình "Router To Workbasket"

  Tình huống: Tạo Router To Workbasket mới
    Khi tôi điền các trường: workbasketName
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Router To Workbasket" được lưu thành công

  Tình huống: Chỉnh sửa Router To Workbasket đã tồn tại
    Cho đã có "Router To Workbasket" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
