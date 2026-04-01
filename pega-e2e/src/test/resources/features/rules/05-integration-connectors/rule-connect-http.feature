# language: vi
@ui @designer @http-connector
Tính năng: Thiết kế HTTP Connector trong Dev Studio
  Là một System Architect, tôi muốn cấu hình HTTP Connector cho integration

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở HTTP Connector Designer và thấy form
    Khi tôi điều hướng đến trang "HTTP Connector" Designer
    Thì tôi thấy form cấu hình connector

  Tình huống: Tạo HTTP Connector mới với cấu hình cơ bản
    Cho tôi đang ở "HTTP Connector" Designer
    Khi tôi điền các trường: endpointUrl, httpMethod, headers
    Và tôi cấu hình authentication và timeout
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "HTTP Connector" được lưu thành công

  Tình huống: Test Connection
    Cho đã có "HTTP Connector" rule trong hệ thống
    Khi tôi nhấn nút Test Connection
    Thì hiển thị kết quả test (success hoặc error message)

  Tình huống: Lỗi validation khi thiếu endpoint
    Cho tôi đang ở "HTTP Connector" Designer
    Khi tôi để trống trường endpoint/connection
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
