# language: vi
@ui @designer @decision
Tính năng: Thiết kế Decision Tree (Decision) trong Dev Studio
  Là một System Architect, tôi muốn quản lý Decision Tree (Decision)

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Decision Tree (Decision) Designer và thấy form
    Khi tôi điều hướng đến trang "Decision Tree (Decision)" Designer
    Thì tôi thấy form cấu hình "Decision Tree (Decision)"

  Tình huống: Tạo Decision Tree (Decision) mới
    Khi tôi điền các trường: rootNode, branches
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Decision Tree (Decision)" được lưu thành công

  Tình huống: Chỉnh sửa Decision Tree (Decision) đã tồn tại
    Cho đã có "Decision Tree (Decision)" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
