# language: vi
@ui @designer @jms-connector
Tính năng: Thiết kế JMS Connector trong Dev Studio
  Là một System Architect, tôi muốn cấu hình JMS Connector cho integration

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở JMS Connector Designer và thấy form
    Khi tôi điều hướng đến trang "JMS Connector" Designer
    Thì tôi thấy form cấu hình connector

  Tình huống: Tạo JMS Connector mới với cấu hình cơ bản
    Cho tôi đang ở "JMS Connector" Designer
    Khi tôi điền các trường: connectionFactory, destinationName
    Và tôi cấu hình authentication và timeout
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "JMS Connector" được lưu thành công

  Tình huống: Test Connection
    Cho đã có "JMS Connector" rule trong hệ thống
    Khi tôi nhấn nút Test Connection
    Thì hiển thị kết quả test (success hoặc error message)

  Tình huống: Lỗi validation khi thiếu endpoint
    Cho tôi đang ở "JMS Connector" Designer
    Khi tôi để trống trường endpoint/connection
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
