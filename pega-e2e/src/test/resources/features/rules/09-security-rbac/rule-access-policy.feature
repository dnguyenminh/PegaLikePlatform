# language: vi
@ui @designer @access-policy
Tính năng: Thiết kế Access Control Policy trong Dev Studio
  Là một System Architect, tôi muốn quản lý Access Control Policy

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Access Control Policy Designer và thấy form
    Khi tôi điều hướng đến trang "Access Control Policy" Designer
    Thì tôi thấy form cấu hình "Access Control Policy"

  Tình huống: Tạo Access Control Policy mới
    Cho tôi đang ở "Access Control Policy" Designer
    Khi tôi điền các trường: conditions, actions, masking strategy
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Access Control Policy" được lưu thành công

  Tình huống: Chỉnh sửa Access Control Policy đã tồn tại
    Cho đã có "Access Control Policy" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "Access Control Policy" Designer
    Khi tôi để trống trường bắt buộc
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
