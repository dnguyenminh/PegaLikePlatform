# language: vi
@ui @designer @rule-obj-workbasket
Tính năng: Thiết kế Workbasket trong Dev Studio
  Là một System Architect, tôi muốn cấu hình Workbasket cho work routing

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Workbasket Designer và thấy form
    Khi tôi điều hướng đến trang "Workbasket" Designer
    Thì tôi thấy form [data-testid="workbasket-designer-form"]

  Tình huống: Tạo Workbasket mới và Save
    Cho tôi đang ở "Workbasket" Designer
    Khi tôi điền các trường: queueName, memberRoles, routingStrategy
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Workbasket" được lưu thành công

  Tình huống: Chỉnh sửa Workbasket đã tồn tại
    Cho đã có "Workbasket" rule trong hệ thống
    Khi tôi mở "Workbasket" rule đó
    Thì form hiển thị dữ liệu đã lưu

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "Workbasket" Designer
    Khi tôi để trống [data-testid="queue-name-input"]
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
