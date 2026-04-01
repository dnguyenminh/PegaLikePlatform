# language: vi
@ui @designer @auth-profile
Tính năng: Quản lý Auth Profile trong Admin Console
  Là một Admin, tôi muốn quản lý Auth Profile

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Xem danh sách Auth Profile
    Khi tôi điều hướng đến trang Auth Profile Manager
    Thì tôi thấy danh sách Auth Profile

  Tình huống: Tạo Auth Profile mới
    Cho tôi đang ở "Auth Profile" Designer
    Khi tôi nhấn nút Create
    Và tôi điền các trường: authType, profileName, credentials
    Và tôi nhấn nút [data-testid="save-button"]
    Thì Auth Profile được tạo thành công

  Tình huống: Lỗi validation
    Khi tôi để trống trường bắt buộc
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
