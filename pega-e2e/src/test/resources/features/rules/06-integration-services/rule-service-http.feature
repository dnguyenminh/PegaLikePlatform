# language: vi
@ui @designer @service-http
Tính năng: Thiết kế Service HTTP trong Dev Studio
  Là một System Architect, tôi muốn expose Service HTTP endpoint cho hệ thống ngoài gọi vào

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Service HTTP Designer và thấy form
    Khi tôi điều hướng đến trang "Service HTTP" Designer
    Thì tôi thấy form cấu hình service

  Tình huống: Tạo Service HTTP mới
    Cho tôi đang ở "Service HTTP" Designer
    Khi tôi điền các trường: path, method, contentType
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Service HTTP" được lưu thành công

  Tình huống: Chỉnh sửa Service HTTP đã tồn tại
    Cho đã có "Service HTTP" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "Service HTTP" Designer
    Khi tôi để trống trường bắt buộc
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
