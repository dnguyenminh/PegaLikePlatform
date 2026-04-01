# language: vi
@ui @designer @oauth
Tính năng: Thiết kế OAuth Provider trong Dev Studio
  Là một System Architect, tôi muốn cấu hình OAuth Provider cho SSO/encryption

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở OAuth Provider Designer và thấy form
    Khi tôi điều hướng đến trang "OAuth Provider" Designer
    Thì tôi thấy form cấu hình "OAuth Provider"

  Tình huống: Tạo OAuth Provider mới
    Cho tôi đang ở "OAuth Provider" Designer
    Khi tôi điền các trường: tokenUrl, clientId, scope
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "OAuth Provider" được lưu thành công

  Tình huống: Test Connection/Validation
    Cho đã có "OAuth Provider" rule trong hệ thống
    Khi tôi nhấn nút Test
    Thì hiển thị kết quả validation

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "OAuth Provider" Designer
    Khi tôi để trống trường bắt buộc
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
