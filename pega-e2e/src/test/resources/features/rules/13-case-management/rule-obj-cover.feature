# language: vi
@ui @designer @rule-obj-cover
Tính năng: Thiết kế Cover Case trong Dev Studio
  Là một System Architect, tôi muốn quản lý Cover Case rules

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Cover Case Designer và thấy form
    Khi tôi điều hướng đến trang "Cover Case" Designer
    Thì tôi thấy form [data-testid="cover-designer-form"]

  Tình huống: Tạo Cover Case mới và Save
    Cho tôi đang ở "Cover Case" Designer
    Khi tôi điền các trường: coverName, childCaseTypes list
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Cover Case" được lưu thành công

  Tình huống: Chỉnh sửa Cover Case đã tồn tại
    Cho đã có "Cover Case" rule trong hệ thống
    Khi tôi mở "Cover Case" rule đó
    Thì form hiển thị dữ liệu đã lưu
    Khi tôi sửa thông tin và nhấn [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "Cover Case" Designer
    Khi tôi để trống [data-testid="cover-name-input"]
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
