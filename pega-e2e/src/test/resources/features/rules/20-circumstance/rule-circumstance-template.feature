# language: vi
@ui @designer @circumstance-template
Tính năng: Thiết kế Circumstance Template trong Dev Studio
  Là một System Architect, tôi muốn quản lý Circumstance Template

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Circumstance Template Designer và thấy form
    Khi tôi điều hướng đến trang "Circumstance Template" Designer
    Thì tôi thấy form cấu hình "Circumstance Template"

  Tình huống: Tạo Circumstance Template mới
    Cho tôi đang ở "Circumstance Template" Designer
    Khi tôi điền các trường: templateId, templateValues map
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Circumstance Template" được lưu thành công

  Tình huống: Chỉnh sửa Circumstance Template đã tồn tại
    Cho đã có "Circumstance Template" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "Circumstance Template" Designer
    Khi tôi để trống trường bắt buộc
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
