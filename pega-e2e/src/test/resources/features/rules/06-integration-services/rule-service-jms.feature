# language: vi
@ui @designer @service-jms
Tính năng: Thiết kế Service JMS trong Dev Studio
  Là một System Architect, tôi muốn expose Service JMS endpoint cho hệ thống ngoài gọi vào

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Service JMS Designer và thấy form
    Khi tôi điều hướng đến trang "Service JMS" Designer
    Thì tôi thấy form cấu hình service

  Tình huống: Tạo Service JMS mới
    Cho tôi đang ở "Service JMS" Designer
    Khi tôi điền các trường: connectionFactory, destination, messageType
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Service JMS" được lưu thành công

  Tình huống: Chỉnh sửa Service JMS đã tồn tại
    Cho đã có "Service JMS" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "Service JMS" Designer
    Khi tôi để trống trường bắt buộc
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
