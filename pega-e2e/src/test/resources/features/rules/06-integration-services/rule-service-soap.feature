# language: vi
@ui @designer @service-soap
Tính năng: Thiết kế Service SOAP trong Dev Studio
  Là một System Architect, tôi muốn expose Service SOAP endpoint cho hệ thống ngoài gọi vào

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Service SOAP Designer và thấy form
    Khi tôi điều hướng đến trang "Service SOAP" Designer
    Thì tôi thấy form cấu hình service

  Tình huống: Tạo Service SOAP mới
    Cho tôi đang ở "Service SOAP" Designer
    Khi tôi điền các trường: wsdlUrl, operation, requestMapping
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Service SOAP" được lưu thành công

  Tình huống: Chỉnh sửa Service SOAP đã tồn tại
    Cho đã có "Service SOAP" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "Service SOAP" Designer
    Khi tôi để trống trường bắt buộc
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
