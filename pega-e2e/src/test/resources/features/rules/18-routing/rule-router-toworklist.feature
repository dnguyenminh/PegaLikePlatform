# language: vi
@ui @designer @routing
Tính năng: Thiết kế Router To Worklist trong Dev Studio
  Là một System Architect, tôi muốn quản lý Router To Worklist

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Router To Worklist Designer và thấy form
    Khi tôi điều hướng đến trang "Router To Worklist" Designer
    Thì tôi thấy form cấu hình "Router To Worklist"

  Tình huống: Tạo Router To Worklist mới
    Khi tôi điền các trường: operatorId
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Router To Worklist" được lưu thành công

  Tình huống: Chỉnh sửa Router To Worklist đã tồn tại
    Cho đã có "Router To Worklist" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
