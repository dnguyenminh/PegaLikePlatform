# language: vi
@ui @designer @rule-obj-flowaction
Tính năng: Thiết kế Flow Action trong Dev Studio
  Là một System Architect, tôi muốn tạo Flow Actions để định nghĩa hành vi nút bấm

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở FlowAction Designer và thấy cấu trúc form
    Khi tôi điều hướng đến "/studio/flow-action-designer/Work-Loan/Submit"
    Thì tôi thấy form [data-testid="flowaction-designer-form"]
    Và tôi thấy dropdown "Action Type " [data-testid="action-type-select"]

  Tình huống: Tạo FlowAction CONNECTOR với harness reference
    Cho tôi đang ở "FlowAction" Designer cho "Submit"
    Khi tôi chọn "CONNECTOR" trong [data-testid="action-type-select"]
    Và tôi nhập "Perform" vào [data-testid="harness-input"]
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "FlowAction" được lưu thành công

  Tình huống: Thêm pre-processing Data Transform
    Cho tôi đang ở "FlowAction" Designer cho "Submit"
    Khi tôi nhấn nút [data-testid="add-pre-button"]
    Và tôi chọn Type "DATA_TRANSFORM" và nhập Rule Name "SetDefaults"
    Và tôi nhấn nút [data-testid="save-button"]
    Thì bảng Pre-Processing có "SetDefaults"

  Tình huống: Bật Validate Form
    Cho tôi đang ở "FlowAction" Designer cho "Submit"
    Khi tôi tick [data-testid="validate-form-checkbox"]
    Và tôi nhấn nút [data-testid="save-button"]
    Thì validateForm được lưu là true

  Tình huống: Lỗi validation khi Action Type trống
    Cho tôi đang ở "FlowAction" Designer cho "NewAction"
    Khi tôi để trống [data-testid="action-type-select"]
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi "Action Type là trường bắt buộc"
