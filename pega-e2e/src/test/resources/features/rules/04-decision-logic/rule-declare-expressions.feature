# language: vi
@ui @designer @rule-declare-expressions
Tính năng: Thiết kế Declare Expression trong Dev Studio
  Là một System Architect trên BPM Platform
  Tôi muốn tạo Declare Expression rules
  Để tự động tính toán giá trị property dựa trên các property khác

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"
    Và tôi đang ở trang Dev Studio "/studio/"

  Tình huống: Mở Expression Designer và thấy cấu trúc form
    Khi tôi điều hướng đến "/studio/expression-designer/Work-Loan/CalcTotal"
    Thì tôi thấy form [data-testid="expression-designer-form"]
    Và tôi thấy field "Target Property " [data-testid="target-property-input"]
    Và tôi thấy dropdown "Expression Type " [data-testid="expression-type-select"]
    Và tôi thấy dropdown "Change Tracking " [data-testid="change-tracking-select"]

  Tình huống: Tạo Expression SIMPLE với hàm SUM
    Cho tôi đang ở "Expression" Designer cho "CalcTotal"
    Khi tôi nhập ".TotalAmount" vào [data-testid="target-property-input"]
    Và tôi chọn "SIMPLE" trong [data-testid="expression-type-select"]
    Và tôi chọn "SUM" trong [data-testid="function-select"]
    Và tôi nhấn nút [data-testid="add-source-button"]
    Và tôi nhập ".Amount" vào source property thứ 1
    Và tôi nhấn nút [data-testid="add-source-button"]
    Và tôi nhập ".Tax" vào source property thứ 2
    Và tôi chọn "WHENEVER_USED" trong [data-testid="change-tracking-select"]
    Và tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo lưu thành công

  Tình huống: Chuyển sang CUSTOM expression với SpEL
    Cho tôi đang ở "Expression" Designer cho "CalcDiscount"
    Khi tôi chọn "CUSTOM" trong [data-testid="expression-type-select"]
    Thì hiển thị textarea cho Custom Expression
    Và ẩn dropdown Function và danh sách Source Properties
    Khi tôi nhập ".Price * (1 - .DiscountRate)" vào Custom Expression
    Và tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo lưu thành công

  Tình huống: Cấu hình Change Tracking là WHENEVER_CHANGED
    Cho tôi đang ở "Expression" Designer cho "CalcTotal"
    Khi tôi chọn "WHENEVER_CHANGED" trong [data-testid="change-tracking-select"]
    Và tôi nhấn nút [data-testid="save-button"]
    Thì Change Tracking được lưu là "WHENEVER_CHANGED"

  Tình huống: Lỗi validation khi Target Property trống
    Cho tôi đang ở "Expression" Designer cho "NewExpression"
    Khi tôi để trống [data-testid="target-property-input"]
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation "Target Property là trường bắt buộc"
