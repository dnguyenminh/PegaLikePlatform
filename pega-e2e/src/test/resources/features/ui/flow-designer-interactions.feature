# language: vi
@ui @designer
Tính năng: Flow Designer — Canvas Interactions
  Là một developer trên BPM Platform
  Tôi muốn thiết kế Flow qua BPMN Canvas với đầy đủ tương tác
  Để cấu hình workflow logic trực quan

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"
    Và tôi đang ở trang Flow Designer

  Tình huống: Shape Palette hiển thị 3 nhóm collapsible
    Thì tôi thấy Shape Palette bên trái
    Và Palette có nhóm "General" với 11 shapes
    Và Palette có nhóm "Automations" với 22 shapes
    Và Palette có nhóm "Conversation" với 4 shapes

  Tình huống: Kéo thả shape từ Palette vào canvas
    Khi tôi kéo shape "Assignment" từ Palette vào canvas
    Thì canvas chứa shape "Assignment"

  Tình huống: Vẽ connector giữa 2 shapes
    Cho canvas có StartShape và AssignmentShape
    Khi tôi kéo connector từ StartShape đến AssignmentShape
    Thì connector hiển thị mũi tên nối 2 shapes

  Tình huống: Click shape mở Properties Panel
    Cho canvas có AssignmentShape
    Khi tôi click vào AssignmentShape
    Thì Properties Panel bên phải hiển thị
    Và Properties Panel có fields: assignTo, viewId, flowAction

  Tình huống: Validation overlay hiển thị lỗi trên canvas
    Cho canvas có DecisionShape không có connector đi ra
    Khi tôi nhấn nút "Validate"
    Thì DecisionShape hiển thị red border
    Và tooltip hiển thị lỗi "Decision shape phải có ít nhất 2 connectors đi ra"

  Tình huống: Lưu flow thành JSON payload hợp lệ
    Cho canvas có flow hoàn chỉnh Start → Assignment → End
    Khi tôi nhấn nút "Save"
    Thì hệ thống lưu thành công
    Và JSON payload tương thích Rule-Obj-Flow schema
