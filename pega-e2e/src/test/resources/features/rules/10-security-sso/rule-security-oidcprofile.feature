# language: vi
@ui @designer @oidc
Tính năng: Thiết kế OIDC Profile trong Dev Studio
  Là một System Architect, tôi muốn cấu hình OIDC Profile cho SSO/encryption

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở OIDC Profile Designer và thấy form
    Khi tôi điều hướng đến trang "OIDC Profile" Designer
    Thì tôi thấy form cấu hình "OIDC Profile"

  Tình huống: Tạo OIDC Profile mới
    Cho tôi đang ở "OIDC Profile" Designer
    Khi tôi điền các trường: issuerUrl, clientId, redirectUri, scopes
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "OIDC Profile" được lưu thành công

  Tình huống: Test Connection/Validation
    Cho đã có "OIDC Profile" rule trong hệ thống
    Khi tôi nhấn nút Test
    Thì hiển thị kết quả validation

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "OIDC Profile" Designer
    Khi tôi để trống trường bắt buộc
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
