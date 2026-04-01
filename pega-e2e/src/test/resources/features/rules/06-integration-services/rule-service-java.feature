# language: vi
@ui @designer @service-java
Tính năng: Thiết kế Service Java trong Dev Studio
  Là một System Architect, tôi muốn expose Service Java endpoint cho hệ thống ngoài gọi vào

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Service Java Designer và thấy form
    Khi tôi điều hướng đến trang "Service Java" Designer
    Thì tôi thấy form cấu hình service

  Tình huống: Tạo Service Java mới
    Cho tôi đang ở "Service Java" Designer
    Khi tôi điền các trường: className, methodName, parameters
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Service Java" được lưu thành công

  Tình huống: Chỉnh sửa Service Java đã tồn tại
    Cho đã có "Service Java" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "Service Java" Designer
    Khi tôi để trống trường bắt buộc
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
