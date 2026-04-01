# language: vi
@ui @designer @java-connector
Tính năng: Thiết kế Java Connector trong Dev Studio
  Là một System Architect, tôi muốn cấu hình Java Connector cho integration

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Java Connector Designer và thấy form
    Khi tôi điều hướng đến trang "Java Connector" Designer
    Thì tôi thấy form cấu hình connector

  Tình huống: Tạo Java Connector mới với cấu hình cơ bản
    Cho tôi đang ở "Java Connector" Designer
    Khi tôi điền các trường: className, methodName
    Và tôi cấu hình authentication và timeout
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Java Connector" được lưu thành công

  Tình huống: Test Connection
    Cho đã có "Java Connector" rule trong hệ thống
    Khi tôi nhấn nút Test Connection
    Thì hiển thị kết quả test (success hoặc error message)

  Tình huống: Lỗi validation khi thiếu endpoint
    Cho tôi đang ở "Java Connector" Designer
    Khi tôi để trống trường endpoint/connection
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
