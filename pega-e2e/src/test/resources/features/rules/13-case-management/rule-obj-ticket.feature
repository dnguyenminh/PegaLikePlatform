# language: vi
@ui @designer @rule-obj-ticket
Tính năng: Thiết kế Ticket (Flow Checkpoint) trong Dev Studio
  Là một System Architect, tôi muốn quản lý Ticket (Flow Checkpoint) rules

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Ticket (Flow Checkpoint) Designer và thấy form
    Khi tôi điều hướng đến trang "Ticket (Flow Checkpoint)" Designer
    Thì tôi thấy form [data-testid="ticket-designer-form"]

  Tình huống: Tạo Ticket (Flow Checkpoint) mới và Save
    Cho tôi đang ở "Ticket (Flow Checkpoint)" Designer
    Khi tôi điền các trường: ticketName, flowRef, targetShapeId
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Ticket (Flow Checkpoint)" được lưu thành công

  Tình huống: Chỉnh sửa Ticket (Flow Checkpoint) đã tồn tại
    Cho đã có "Ticket (Flow Checkpoint)" rule trong hệ thống
    Khi tôi mở "Ticket (Flow Checkpoint)" rule đó
    Thì form hiển thị dữ liệu đã lưu
    Khi tôi sửa thông tin và nhấn [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "Ticket (Flow Checkpoint)" Designer
    Khi tôi để trống [data-testid="ticket-name-input"]
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
