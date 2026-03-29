# language: vi
@ui @operator
Tính năng: Operator Portal — Worklist và Case Worker UI
  Là một operator trên BPM Platform
  Tôi muốn xử lý cases qua Operator Portal với Constellation 3-column layout
  Để hoàn thành công việc hiệu quả

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "operator1" và mật khẩu "password123"

  Tình huống: Worklist hiển thị danh sách assignments
    Khi tôi truy cập trang Worklist
    Thì tôi thấy bảng danh sách assignments
    Và bảng có các cột: Case ID, Case Type, Status, Urgency, SLA Deadline

  Tình huống: Click vào case mở Case Worker UI 3 cột
    Cho có assignment trong worklist của tôi
    Khi tôi click vào case trong worklist
    Thì tôi thấy Case Header với Icon, ID, Title, Status
    Và tôi thấy Stages Path (Chevron Stepper)
    Và tôi thấy Summary Panel bên trái
    Và tôi thấy Work Area ở giữa với form
    Và tôi thấy Utilities Panel bên phải

  Tình huống: Stages Path hiển thị đúng trạng thái
    Cho case đang ở stage thứ 2 trong 3 stages
    Khi tôi mở case
    Thì stage 1 hiển thị completed (checkmark)
    Và stage 2 hiển thị current (active)
    Và stage 3 hiển thị future (xám)

  Tình huống: Submit form trên Work Area
    Cho tôi đang xem case với form assignment
    Khi tôi điền field "CustomerName" với giá trị "Test User"
    Và tôi nhấn nút "Submit"
    Thì form được submit thành công
    Và case advance đến step tiếp theo

  Tình huống: Utilities Panel — Pulse tab
    Cho tôi đang xem case
    Khi tôi chuyển sang tab "Pulse" trong Utilities Panel
    Và tôi nhập comment "Đang xử lý hồ sơ"
    Và tôi nhấn nút gửi
    Thì comment hiển thị trong danh sách Pulse

  Tình huống: Utilities Panel — Attachments tab
    Cho tôi đang xem case
    Khi tôi chuyển sang tab "Attachments" trong Utilities Panel
    Thì tôi thấy danh sách file đính kèm
    Và tôi thấy nút Upload

  Tình huống: Utilities Panel — History tab
    Cho tôi đang xem case đã có thay đổi
    Khi tôi chuyển sang tab "History" trong Utilities Panel
    Thì tôi thấy audit trail entries
    Và mỗi entry có thời gian, người thực hiện, hành động
