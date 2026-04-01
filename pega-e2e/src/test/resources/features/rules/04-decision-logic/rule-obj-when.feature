# language: vi
@ui @designer @rule-obj-when
Tính năng: Thiết kế When Rule trong Dev Studio
  Là một System Architect trên BPM Platform
  Tôi muốn tạo When Rules (điều kiện Boolean)
  Để sử dụng trong Flow connectors, visibility conditions, và validation

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"
    Và tôi đang ở trang Dev Studio "/studio/"

  Tình huống: Mở When Rule Designer và thấy cấu trúc form
    Khi tôi điều hướng đến "/studio/when-rule-designer/Work-Loan/IsApproved"
    Thì tôi thấy form [data-testid="when-rule-designer-form"]
    Và tôi thấy toggle "Expression Type " [data-testid="expression-type-toggle"]
    Và tôi thấy bảng Conditions [data-testid="conditions-table"]
    Và tôi thấy field "Logic String " [data-testid="logic-string-input"]

  Tình huống: Tạo When Rule với 1 điều kiện đơn giản
    Cho tôi đang ở "When Rule" Designer cho "IsHighValue"
    Và Expression Type đang là "SIMPLE"
    Khi tôi nhấn nút [data-testid="add-condition-button"]
    Và tôi nhập Property ".LoanAmount" cho condition A
    Và tôi chọn Operator ">" cho condition A
    Và tôi nhập Value "100000000" cho condition A
    Và Logic String tự động hiển thị "A"
    Và tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo lưu thành công

  Tình huống: Tạo When Rule với nhiều điều kiện AND/OR
    Cho tôi đang ở "When Rule" Designer cho "IsEligible"
    Khi tôi nhấn nút [data-testid="add-condition-button"]
    Và tôi cấu hình condition A: ".CreditScore" ">=" "700"
    Và tôi nhấn nút [data-testid="add-condition-button"]
    Và tôi cấu hình condition B: ".Income" ">" "50000000"
    Và tôi nhấn nút [data-testid="add-condition-button"]
    Và tôi cấu hình condition C: ".Age" ">=" "21"
    Và tôi nhập "A AND (B OR C)" vào [data-testid="logic-string-input"]
    Và tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo lưu thành công
    Và bảng Conditions có 3 dòng (A, B, C)

  Tình huống: Chuyển sang ADVANCED mode với SpEL
    Cho tôi đang ở "When Rule" Designer cho "ComplexCheck"
    Khi tôi chuyển [data-testid="expression-type-toggle"] sang "ADVANCED"
    Thì bảng Conditions bị ẩn
    Và hiển thị textarea cho SpEL expression
    Khi tôi nhập ".Amount > 0 && .Status != 'Rejected'"
    Và tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo lưu thành công

  Tình huống: Lỗi validation khi không có điều kiện nào
    Cho tôi đang ở "When Rule" Designer cho "EmptyWhen"
    Và Expression Type là "SIMPLE"
    Và bảng Conditions trống
    Khi tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation "Cần ít nhất 1 điều kiện"

  Tình huống: Chỉnh sửa When Rule đã tồn tại
    Cho đã có "When Rule" "IsApproved" cho class "Work-Loan"
    Khi tôi điều hướng đến "/studio/when-rule-designer/Work-Loan/IsApproved"
    Thì form hiển thị conditions và logic string đã lưu
    Khi tôi sửa Value của condition A thành "200000000"
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
