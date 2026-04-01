# language: vi
@ui @designer @service-rest
Tính năng: Thiết kế Service REST (Inbound) trong Dev Studio
  Là một System Architect, tôi muốn expose Service REST (Inbound) endpoint cho hệ thống ngoài gọi vào

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Service REST (Inbound) Designer và thấy form
    Khi tôi điều hướng đến trang "Service REST (Inbound)" Designer
    Thì tôi thấy form cấu hình service

  Tình huống: Tạo Service REST (Inbound) mới
    Cho tôi đang ở "Service REST (Inbound)" Designer
    Khi tôi điền các trường: basePath, method, requestSchema, responseSchema
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Service REST (Inbound)" được lưu thành công

  Tình huống: Chỉnh sửa Service REST (Inbound) đã tồn tại
    Cho đã có "Service REST (Inbound)" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "Service REST (Inbound)" Designer
    Khi tôi để trống trường bắt buộc
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
