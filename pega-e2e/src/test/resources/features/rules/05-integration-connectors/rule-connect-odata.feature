# language: vi
@ui @designer @odata-connector
Tính năng: Thiết kế OData Connector trong Dev Studio
  Là một System Architect, tôi muốn cấu hình OData Connector cho integration

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở OData Connector Designer và thấy form
    Khi tôi điều hướng đến trang "OData Connector" Designer
    Thì tôi thấy form cấu hình connector

  Tình huống: Tạo OData Connector mới với cấu hình cơ bản
    Cho tôi đang ở "OData Connector" Designer
    Khi tôi điền các trường: serviceUrl, entitySet
    Và tôi cấu hình authentication và timeout
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "OData Connector" được lưu thành công

  Tình huống: Test Connection
    Cho đã có "OData Connector" rule trong hệ thống
    Khi tôi nhấn nút Test Connection
    Thì hiển thị kết quả test (success hoặc error message)

  Tình huống: Lỗi validation khi thiếu endpoint
    Cho tôi đang ở "OData Connector" Designer
    Khi tôi để trống trường endpoint/connection
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
