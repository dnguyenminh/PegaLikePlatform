# language: vi
@ui @designer @binary-file
Tính năng: Quản lý Binary File trong Dev Studio
  Là một System Architect, tôi muốn quản lý Binary File assets

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Upload Binary File mới
    Khi tôi điều hướng đến trang Binary File Manager
    Và tôi upload file với: extension, directory, contentBase64
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "file" được lưu thành công

  Tình huống: Download Binary File đã tồn tại
    Cho đã có Binary File trong hệ thống
    Khi tôi click Download
    Thì file được tải về

  Tình huống: Lỗi khi upload file quá lớn
    Khi tôi upload file vượt quá giới hạn kích thước
    Thì hiển thị lỗi "File quá lớn"
