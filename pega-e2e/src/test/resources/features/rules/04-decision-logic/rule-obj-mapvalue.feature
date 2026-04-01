# language: vi
@ui @designer @obj-mapvalue
Tính năng: Thiết kế Map Value trong Dev Studio
  Là một System Architect, tôi muốn quản lý Map Value

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Map Value Designer và thấy form
    Khi tôi điều hướng đến trang "Map Value" Designer
    Thì tôi thấy form cấu hình "Map Value"

  Tình huống: Tạo Map Value mới
    Cho tôi đang ở "Map Value" Designer
    Khi tôi điền các trường: keyProperty, valueProperty, entries list
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Map Value" được lưu thành công

  Tình huống: Chỉnh sửa Map Value đã tồn tại
    Cho đã có "Map Value" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "Map Value" Designer
    Khi tôi để trống trường bắt buộc
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
