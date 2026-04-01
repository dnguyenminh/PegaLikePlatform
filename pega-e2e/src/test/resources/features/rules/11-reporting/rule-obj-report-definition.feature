# language: vi
@ui @designer @obj-report-definition
Tính năng: Thiết kế Report Definition trong Dev Studio
  Là một System Architect, tôi muốn quản lý Report Definition

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Report Definition Designer và thấy form
    Khi tôi điều hướng đến trang "Report Definition" Designer
    Thì tôi thấy form cấu hình "Report Definition"

  Tình huống: Tạo Report Definition mới
    Cho tôi đang ở "Report Definition" Designer
    Khi tôi điền các trường: columns, filters, sorting, aggregates
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Report Definition" được lưu thành công

  Tình huống: Chỉnh sửa Report Definition đã tồn tại
    Cho đã có "Report Definition" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "Report Definition" Designer
    Khi tôi để trống trường bắt buộc
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
