# language: vi
@ui @designer @admin
Tính năng: Thiết kế Rule Test Suite trong Dev Studio
  Là một System Architect, tôi muốn quản lý Rule Test Suite

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Rule Test Suite Designer và thấy form
    Khi tôi điều hướng đến trang "Rule Test Suite" Designer
    Thì tôi thấy form cấu hình "Rule Test Suite"

  Tình huống: Tạo Rule Test Suite mới
    Cho tôi đang ở "Rule Test Suite" Designer
    Khi tôi điền các trường: testCases list, runOrder
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Rule Test Suite" được lưu thành công

  Tình huống: Chỉnh sửa Rule Test Suite đã tồn tại
    Cho đã có "Rule Test Suite" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
