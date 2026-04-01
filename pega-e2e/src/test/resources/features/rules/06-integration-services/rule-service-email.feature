# language: vi
@ui @designer @service-email
Tính năng: Thiết kế Service Email trong Dev Studio
  Là một System Architect, tôi muốn expose Service Email endpoint cho hệ thống ngoài gọi vào

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Service Email Designer và thấy form
    Khi tôi điều hướng đến trang "Service Email" Designer
    Thì tôi thấy form cấu hình service

  Tình huống: Tạo Service Email mới
    Cho tôi đang ở "Service Email" Designer
    Khi tôi điền các trường: emailAccount, folderName, routingRule
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Service Email" được lưu thành công

  Tình huống: Chỉnh sửa Service Email đã tồn tại
    Cho đã có "Service Email" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "Service Email" Designer
    Khi tôi để trống trường bắt buộc
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
