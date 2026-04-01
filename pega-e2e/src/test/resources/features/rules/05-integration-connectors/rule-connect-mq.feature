# language: vi
@ui @designer @mq-connector
Tính năng: Thiết kế MQ Connector trong Dev Studio
  Là một System Architect, tôi muốn cấu hình MQ Connector cho integration

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở MQ Connector Designer và thấy form
    Khi tôi điều hướng đến trang "MQ Connector" Designer
    Thì tôi thấy form cấu hình connector

  Tình huống: Tạo MQ Connector mới với cấu hình cơ bản
    Cho tôi đang ở "MQ Connector" Designer
    Khi tôi điền các trường: queueManager, queueName, channel
    Và tôi cấu hình authentication và timeout
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "MQ Connector" được lưu thành công

  Tình huống: Test Connection
    Cho đã có "MQ Connector" rule trong hệ thống
    Khi tôi nhấn nút Test Connection
    Thì hiển thị kết quả test (success hoặc error message)

  Tình huống: Lỗi validation khi thiếu endpoint
    Cho tôi đang ở "MQ Connector" Designer
    Khi tôi để trống trường endpoint/connection
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
