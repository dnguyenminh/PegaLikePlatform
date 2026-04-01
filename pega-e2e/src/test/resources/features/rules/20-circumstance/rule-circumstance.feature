# language: vi
@ui @designer @rule-circumstance
Tính năng: Quản lý Circumstance Rules trong Dev Studio
  Là một Application Developer trên BPM Platform
  Tôi muốn tạo circumstanced versions của Rule theo ngữ cảnh
  Để hệ thống tự động chọn phiên bản phù hợp tại runtime

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"
    Và tôi đang ở trang Dev Studio "/studio/"

  Tình huống: Xem danh sách circumstance rules
    Khi tôi điều hướng đến "/studio/circumstance-rules"
    Thì tôi thấy trang [data-testid="circumstance-rules-page"]
    Và trang hiển thị danh sách các circumstanced rules đã tạo
    Và mỗi dòng hiển thị: rule name, circumstance type, base rule, trạng thái

  Tình huống: Tạo Property Circumstance — specialize rule theo giá trị property
    Cho flow "ProcessLoan" đã tồn tại trong class "MyApp-Work-Loan"
    Khi tôi điều hướng đến trang chi tiết flow "ProcessLoan"
    Và tôi nhấn nút "Specialize by Circumstance" trên form header
    Và tôi chọn loại circumstance "Property" từ dialog
    Và tôi nhập property ".CustomerType" vào ô property path
    Và tôi chọn operator "EQ"
    Và tôi nhập giá trị "VIP" vào ô circumstance value
    Và tôi nhấn nút "Create Specialized Version"
    Thì tôi thấy thông báo "Circumstanced version đã được tạo thành công"
    Và form hiển thị badge "Circumstanced" với link "View Base Rule"
    Và circumstance type hiển thị "Property: .CustomerType = VIP"

  Tình huống: Tạo Date Circumstance — rule áp dụng trong khoảng thời gian
    Cho decision table "PromotionDiscount" đã tồn tại trong class "MyApp-Decision"
    Khi tôi điều hướng đến trang chi tiết decision table "PromotionDiscount"
    Và tôi nhấn nút "Specialize by Circumstance" trên form header
    Và tôi chọn loại circumstance "Date" từ dialog
    Và tôi nhập ngày bắt đầu "2025-06-01" vào ô start date
    Và tôi nhập ngày kết thúc "2025-12-31" vào ô end date
    Và tôi nhấn nút "Create Specialized Version"
    Thì tôi thấy thông báo "Circumstanced version đã được tạo thành công"
    Và form hiển thị badge "Circumstanced" với link "View Base Rule"
    Và circumstance type hiển thị "Date: 2025-06-01 → 2025-12-31"

  Tình huống: Tạo Template Circumstance — tổ hợp nhiều điều kiện
    Cho circumstance template "RegionAndTier" đã tồn tại với properties ".Region" và ".CustomerTier"
    Và when rule "CheckEligibility" đã tồn tại trong class "MyApp-Decision"
    Khi tôi điều hướng đến trang chi tiết when rule "CheckEligibility"
    Và tôi nhấn nút "Specialize by Circumstance" trên form header
    Và tôi chọn loại circumstance "Template" từ dialog
    Và tôi chọn template "RegionAndTier" từ dropdown
    Và tôi nhập giá trị ".Region" = "VN" và ".CustomerTier" = "GOLD"
    Và tôi nhấn nút "Create Specialized Version"
    Thì tôi thấy thông báo "Circumstanced version đã được tạo thành công"
    Và form hiển thị badge "Circumstanced" với link "View Base Rule"
    Và circumstance type hiển thị "Template: RegionAndTier (VN, GOLD)"
