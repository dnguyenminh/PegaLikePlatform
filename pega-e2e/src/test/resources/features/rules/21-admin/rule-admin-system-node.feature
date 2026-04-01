# language: vi
@ui @designer @admin
Tính năng: Thiết kế System Node trong Dev Studio
  Là một System Architect, tôi muốn quản lý System Node

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở System Node Designer và thấy form
    Khi tôi điều hướng đến trang "System Node" Designer
    Thì tôi thấy form cấu hình "System Node"

  Tình huống: Tạo System Node mới
    Cho tôi đang ở "System Node" Designer
    Khi tôi điền các trường: nodeId, classification
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "System Node" được lưu thành công

  Tình huống: Chỉnh sửa System Node đã tồn tại
    Cho đã có "System Node" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
