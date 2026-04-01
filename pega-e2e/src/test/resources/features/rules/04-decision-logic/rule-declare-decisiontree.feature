# language: vi
@ui @designer @declarative
Tính năng: Thiết kế Decision Tree (Declare) trong Dev Studio
  Là một System Architect, tôi muốn quản lý Decision Tree (Declare)

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Decision Tree (Declare) Designer và thấy form
    Khi tôi điều hướng đến trang "Decision Tree (Declare)" Designer
    Thì tôi thấy form cấu hình "Decision Tree (Declare)"

  Tình huống: Tạo Decision Tree (Declare) mới
    Khi tôi điền các trường: rootNode, branches
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Decision Tree (Declare)" được lưu thành công

  Tình huống: Chỉnh sửa Decision Tree (Declare) đã tồn tại
    Cho đã có "Decision Tree (Declare)" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
