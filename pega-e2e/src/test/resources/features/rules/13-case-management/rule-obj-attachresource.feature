# language: vi
@ui @designer @rule-obj-attachresource
Tính năng: Thiết kế Attach Resource trong Dev Studio
  Là một System Architect, tôi muốn quản lý Attach Resource rules

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Attach Resource Designer và thấy form
    Khi tôi điều hướng đến trang "Attach Resource" Designer
    Thì tôi thấy form [data-testid="attach-resource-form"]

  Tình huống: Tạo Attach Resource mới và Save
    Cho tôi đang ở "Attach Resource" Designer
    Khi tôi điền các trường: attachmentCategory, required, allowedMimeTypes, maxFileSizeMb
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Attach Resource" được lưu thành công

  Tình huống: Chỉnh sửa Attach Resource đã tồn tại
    Cho đã có "Attach Resource" rule trong hệ thống
    Khi tôi mở "Attach Resource" rule đó
    Thì form hiển thị dữ liệu đã lưu
    Khi tôi sửa thông tin và nhấn [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "Attach Resource" Designer
    Khi tôi để trống [data-testid="category-input"]
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
