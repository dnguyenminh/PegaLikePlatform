# language: vi
@ui @designer @rule-obj-activity
Tính năng: Thiết kế Activity trong Dev Studio
  Là một System Architect trên BPM Platform
  Tôi muốn tạo và cấu hình Activity rules
  Để định nghĩa chuỗi xử lý tuần tự cho logic nghiệp vụ

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"
    Và tôi đang ở trang Dev Studio "/studio/"

  Tình huống: Mở Activity Designer và thấy cấu trúc form
    Khi tôi điều hướng đến "/studio/activity-designer/Work-Loan/ValidateData"
    Thì tôi thấy form [data-testid="activity-designer-form"]
    Và tôi thấy bảng Steps [data-testid="steps-table"]
    Và tôi thấy bảng Parameters [data-testid="parameters-table"]

  Tình huống: Thêm Step mới vào Activity
    Cho tôi đang ở "Activity" Designer cho "ValidateData"
    Khi tôi nhấn nút [data-testid="add-step-button"]
    Và tôi chọn Method "Property-Set" cho step mới
    Và tôi nhập Label "Set loan status"
    Và tôi nhập Parameters {"propertyName": ".Status", "value": "Validated"}
    Và tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo lưu thành công
    Và bảng Steps có thêm 1 dòng mới

  Tình huống: Thêm Parameter cho Activity
    Cho tôi đang ở "Activity" Designer cho "ValidateData"
    Khi tôi nhấn nút [data-testid="add-parameter-button"]
    Và tôi nhập Name "LoanId"
    Và tôi chọn Direction "IN"
    Và tôi chọn DataType "TEXT"
    Và tôi tick checkbox Required
    Và tôi nhấn nút [data-testid="save-button"]
    Thì bảng Parameters có parameter "LoanId" với direction "IN"

  Tình huống: Cảnh báo guardrail khi Activity có quá 30 steps
    Cho tôi đang ở "Activity" Designer cho "LargeActivity"
    Và Activity đã có 30 steps
    Khi tôi nhấn nút [data-testid="add-step-button"]
    Thì hiển thị cảnh báo "Activity không nên có quá 30 steps"

  Tình huống: Chỉnh sửa Activity đã tồn tại
    Cho đã có "Activity" "ProcessPayment" cho class "Work-Loan"
    Khi tôi điều hướng đến "/studio/activity-designer/Work-Loan/ProcessPayment"
    Thì form hiển thị dữ liệu đã lưu
    Và bảng Steps hiển thị các steps hiện có
    Khi tôi sửa Label của step 1 thành "Updated label"
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi step không có method
    Cho tôi đang ở "Activity" Designer cho "NewActivity"
    Khi tôi nhấn nút [data-testid="add-step-button"]
    Và tôi để trống field Method
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation "Method là trường bắt buộc"
