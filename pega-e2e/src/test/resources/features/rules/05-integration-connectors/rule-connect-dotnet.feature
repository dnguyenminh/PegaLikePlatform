# language: vi
@ui @designer @dotnet-connector
Tính năng: Thiết kế dotNet Connector trong Dev Studio
  Là một System Architect, tôi muốn cấu hình dotNet Connector cho integration

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở dotNet Connector Designer và thấy form
    Khi tôi điều hướng đến trang "dotNet Connector" Designer
    Thì tôi thấy form cấu hình connector

  Tình huống: Tạo dotNet Connector mới với cấu hình cơ bản
    Cho tôi đang ở "dotNet Connector" Designer
    Khi tôi điền các trường: assemblyName, className
    Và tôi cấu hình authentication và timeout
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "dotNet Connector" được lưu thành công

  Tình huống: Test Connection
    Cho đã có "dotNet Connector" rule trong hệ thống
    Khi tôi nhấn nút Test Connection
    Thì hiển thị kết quả test (success hoặc error message)

  Tình huống: Lỗi validation khi thiếu endpoint
    Cho tôi đang ở "dotNet Connector" Designer
    Khi tôi để trống trường endpoint/connection
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
