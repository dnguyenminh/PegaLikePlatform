# language: vi
@ui @designer
Tính năng: Case Type Designer — Workflow Tab Interactions
  Là một developer trên BPM Platform
  Tôi muốn tương tác với Case Type Designer
  Để cấu hình workflow, stages, processes

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"
    Và tôi đang ở trang Case Type Designer cho "PersonalLoan"

  Tình huống: Hiển thị pipeline stages dạng Kanban ngang
    Thì tôi thấy pipeline với các stages hiển thị dạng cột
    Và mỗi stage có tiêu đề và menu context

  Tình huống: Thêm stage mới
    Khi tôi nhấn nút "+ Add stage"
    Và tôi nhập tên stage "Verification"
    Thì stage "Verification" xuất hiện trong pipeline

  Tình huống: Click stage mở Context Panel bên phải
    Khi tôi click vào stage "Thu Thập Thông Tin"
    Thì Context Panel slide ra từ phải
    Và Context Panel có tabs: General, Routing, SLA, Validation, View

  Tình huống: Lưu Case Type thành JSON payload hợp lệ
    Khi tôi nhấn nút "Save"
    Thì hệ thống lưu thành công
    Và JSON payload tương thích Rule-Obj-CaseType schema

  Tình huống: Chuyển sang Data Model tab
    Khi tôi click tab "Data Model"
    Thì tôi thấy bảng Properties với cột Field Name, Type, ID
    Và tôi thấy nút "+ Add Field"
