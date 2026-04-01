# language: vi
@ui @designer @saml
Tính năng: Thiết kế SAML Auth Profile trong Dev Studio
  Là một System Architect, tôi muốn cấu hình SAML Auth Profile cho SSO/encryption

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở SAML Auth Profile Designer và thấy form
    Khi tôi điều hướng đến trang "SAML Auth Profile" Designer
    Thì tôi thấy form cấu hình "SAML Auth Profile"

  Tình huống: Tạo SAML Auth Profile mới
    Cho tôi đang ở "SAML Auth Profile" Designer
    Khi tôi điền các trường: entityId, ssoUrl, certificate
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "SAML Auth Profile" được lưu thành công

  Tình huống: Test Connection/Validation
    Cho đã có "SAML Auth Profile" rule trong hệ thống
    Khi tôi nhấn nút Test
    Thì hiển thị kết quả validation

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "SAML Auth Profile" Designer
    Khi tôi để trống trường bắt buộc
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
