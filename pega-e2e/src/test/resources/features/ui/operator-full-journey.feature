# language: vi
@ui @operator
Tính năng: Operator Portal Full Journey
  Là một case worker
  Tôi muốn xử lý case từ đầu đến cuối qua Operator Portal
  Để hoàn thành công việc được giao

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Operator thấy worklist với cases được gán
    Khi tôi điều hướng đến Operator Portal
    Thì tôi thấy worklist với danh sách cases
    Và mỗi case hiển thị Case ID, Case Type, Status, Urgency

  Tình huống: Mở case hiển thị layout 3 cột Constellation
    Cho có case đang mở trong worklist
    Khi tôi click vào case trong worklist
    Thì tôi thấy Case Header với Icon, ID, Title, Status
    Và tôi thấy Stages Path dạng chevron stepper
    Và tôi thấy Summary Panel bên trái
    Và tôi thấy Work Area ở giữa với form
    Và tôi thấy Utilities Panel bên phải với tabs

  Tình huống: Submit form chuyển case sang stage tiếp theo
    Cho tôi đang xem case ở stage đầu tiên
    Khi tôi điền form trong Work Area
    Và tôi nhấn nút "Submit"
    Thì case chuyển sang stage tiếp theo
    Và Stages Path cập nhật stage hiện tại
