# language: vi
@ui @designer @orgdivision
Tính năng: Thiết kế Division trong Dev Studio
  Là một System Architect, tôi muốn quản lý Division

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Division Designer và thấy form
    Khi tôi điều hướng đến trang "Division" Designer
    Thì tôi thấy form cấu hình "Division"

  Tình huống: Tạo Division mới
    Khi tôi điền các trường: divisionName, parentOrg
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Division" được lưu thành công

  Tình huống: Chỉnh sửa Division đã tồn tại
    Cho đã có "Division" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
