# language: vi
@ui @designer @rule-obj-datatransform
Tính năng: Thiết kế Data Transform trong Dev Studio
  Là một System Architect trên BPM Platform
  Tôi muốn tạo Data Transform rules
  Để chuyển đổi và khởi tạo dữ liệu giữa các Pages

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"
    Và tôi đang ở trang Dev Studio "/studio/"

  Tình huống: Mở Data Transform Designer và thấy cấu trúc form
    Khi tôi điều hướng đến "/studio/data-transform/Work-Loan/SetDefaults"
    Thì tôi thấy form [data-testid="data-transform-designer-form"]
    Và tôi thấy field "Target Page " [data-testid="target-page-input"]
    Và tôi thấy bảng Actions [data-testid="actions-table"]

  Tình huống: Tạo Data Transform với action SET
    Cho tôi đang ở "Data Transform" Designer cho "SetDefaults"
    Khi tôi nhập "pyWorkPage" vào [data-testid="target-page-input"]
    Và tôi nhấn nút [data-testid="add-action-button"]
    Và tôi chọn Type "SET" cho action mới
    Và tôi nhập Target ".Status" cho action
    Và tôi chọn Source Type "LITERAL"
    Và tôi nhập Source Value "New"
    Và tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo lưu thành công
    Và bảng Actions có 1 dòng với Type "SET"

  Tình huống: Thêm action APPEND vào danh sách
    Cho tôi đang ở "Data Transform" Designer cho "AddDocuments"
    Khi tôi nhấn nút [data-testid="add-action-button"]
    Và tôi chọn Type "APPEND" cho action mới
    Và tôi nhập Target ".Documents" cho action
    Và tôi chọn Source Type "PROPERTY"
    Và tôi nhập Source Value ".NewDocument"
    Và tôi nhấn nút [data-testid="save-button"]
    Thì bảng Actions có action Type "APPEND"

  Tình huống: Thêm action APPLY_DATA_TRANSFORM lồng nhau
    Cho tôi đang ở "Data Transform" Designer cho "InitCase"
    Khi tôi nhấn nút [data-testid="add-action-button"]
    Và tôi chọn Type "APPLY_DATA_TRANSFORM" cho action mới
    Và tôi nhập Source Value "SetCustomerDefaults" (tên Data Transform khác)
    Và tôi nhấn nút [data-testid="save-button"]
    Thì bảng Actions có action gọi Data Transform "SetCustomerDefaults"

  Tình huống: Chỉnh sửa Data Transform đã tồn tại
    Cho đã có "Data Transform" "SetDefaults" cho class "Work-Loan"
    Khi tôi điều hướng đến "/studio/data-transform/Work-Loan/SetDefaults"
    Thì form hiển thị Target Page và Actions đã lưu
    Khi tôi sửa Source Value của action 1 thành "Open"
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi Target Page trống
    Cho tôi đang ở "Data Transform" Designer cho "NewTransform"
    Khi tôi để trống [data-testid="target-page-input"]
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation "Target Page là trường bắt buộc"
