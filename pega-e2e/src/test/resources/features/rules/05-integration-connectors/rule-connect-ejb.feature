# language: vi
@ui @designer @ejb-connector
Tính năng: Thiết kế EJB Connector trong Dev Studio
  Là một System Architect, tôi muốn cấu hình EJB Connector cho integration

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở EJB Connector Designer và thấy form
    Khi tôi điều hướng đến trang "EJB Connector" Designer
    Thì tôi thấy form cấu hình connector

  Tình huống: Tạo EJB Connector mới với cấu hình cơ bản
    Cho tôi đang ở "EJB Connector" Designer
    Khi tôi điền các trường: jndiName, interfaceClass
    Và tôi cấu hình authentication và timeout
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "EJB Connector" được lưu thành công

  Tình huống: Test Connection
    Cho đã có "EJB Connector" rule trong hệ thống
    Khi tôi nhấn nút Test Connection
    Thì hiển thị kết quả test (success hoặc error message)

  Tình huống: Lỗi validation khi thiếu endpoint
    Cho tôi đang ở "EJB Connector" Designer
    Khi tôi để trống trường endpoint/connection
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
