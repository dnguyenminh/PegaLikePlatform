# language: vi
@ui @designer @service-mq
Tính năng: Thiết kế Service MQ trong Dev Studio
  Là một System Architect, tôi muốn expose Service MQ endpoint cho hệ thống ngoài gọi vào

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Service MQ Designer và thấy form
    Khi tôi điều hướng đến trang "Service MQ" Designer
    Thì tôi thấy form cấu hình service

  Tình huống: Tạo Service MQ mới
    Cho tôi đang ở "Service MQ" Designer
    Khi tôi điền các trường: queueManager, queueName, messageFormat
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Service MQ" được lưu thành công

  Tình huống: Chỉnh sửa Service MQ đã tồn tại
    Cho đã có "Service MQ" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "Service MQ" Designer
    Khi tôi để trống trường bắt buộc
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
