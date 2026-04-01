# language: vi
@ui @designer @rule-obj-activitytype
Tính năng: Thiết kế Activity Type trong Dev Studio
  Là một System Architect, tôi muốn quản lý Activity Type rules

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Activity Type Designer và thấy form
    Khi tôi điều hướng đến trang "Activity Type" Designer
    Thì tôi thấy form [data-testid="activity-type-form"]

  Tình huống: Tạo Activity Type mới và Save
    Cho tôi đang ở "Activity Type" Designer
    Khi tôi điền các trường: activityCategory (UTILITY/CONNECTOR/ROUTER/SYSTEM)
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Activity Type" được lưu thành công

  Tình huống: Chỉnh sửa Activity Type đã tồn tại
    Cho đã có "Activity Type" rule trong hệ thống
    Khi tôi mở "Activity Type" rule đó
    Thì form hiển thị dữ liệu đã lưu

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "Activity Type" Designer
    Khi tôi để trống [data-testid="category-select"]
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
