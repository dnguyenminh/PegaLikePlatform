# language: vi
@ui @designer @kek
Tính năng: Thiết kế Encryption Key (KEK) trong Dev Studio
  Là một System Architect, tôi muốn cấu hình Encryption Key (KEK) cho SSO/encryption

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Encryption Key (KEK) Designer và thấy form
    Khi tôi điều hướng đến trang "Encryption Key (KEK)" Designer
    Thì tôi thấy form cấu hình "Encryption Key (KEK)"

  Tình huống: Tạo Encryption Key (KEK) mới
    Cho tôi đang ở "Encryption Key (KEK)" Designer
    Khi tôi điền các trường: algorithm, keySize, keyStore, keyAlias
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Encryption Key (KEK)" được lưu thành công

  Tình huống: Test Connection/Validation
    Cho đã có "Encryption Key (KEK)" rule trong hệ thống
    Khi tôi nhấn nút Test
    Thì hiển thị kết quả validation

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "Encryption Key (KEK)" Designer
    Khi tôi để trống trường bắt buộc
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
