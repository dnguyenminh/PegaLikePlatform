# language: vi
@ui @designer @cassandra-connector
Tính năng: Thiết kế Cassandra Connector trong Dev Studio
  Là một System Architect, tôi muốn cấu hình Cassandra Connector cho integration

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Cassandra Connector Designer và thấy form
    Khi tôi điều hướng đến trang "Cassandra Connector" Designer
    Thì tôi thấy form cấu hình connector

  Tình huống: Tạo Cassandra Connector mới với cấu hình cơ bản
    Cho tôi đang ở "Cassandra Connector" Designer
    Khi tôi điền các trường: keyspace, tableName
    Và tôi cấu hình authentication và timeout
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Cassandra Connector" được lưu thành công

  Tình huống: Test Connection
    Cho đã có "Cassandra Connector" rule trong hệ thống
    Khi tôi nhấn nút Test Connection
    Thì hiển thị kết quả test (success hoặc error message)

  Tình huống: Lỗi validation khi thiếu endpoint
    Cho tôi đang ở "Cassandra Connector" Designer
    Khi tôi để trống trường endpoint/connection
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
