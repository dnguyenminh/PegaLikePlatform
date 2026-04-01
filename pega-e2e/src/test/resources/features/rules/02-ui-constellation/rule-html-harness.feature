# language: vi
@ui @designer @rule-html-harness
Tính năng: Thiết kế Harness trong Dev Studio
  Là một System Architect, tôi muốn tạo Harness để định nghĩa layout màn hình

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Harness Designer và thấy cấu trúc form
    Khi tôi điều hướng đến "/studio/harness-designer/Work-Loan/Perform"
    Thì tôi thấy form [data-testid="harness-designer-form"]
    Và tôi thấy dropdown "Harness Type " [data-testid="harness-type-select"]
    Và tôi thấy dropdown Layout [data-testid="harness-layout-select"]

  Tình huống: Tạo Harness PERFORM với layout 3 cột Constellation
    Cho tôi đang ở "Harness" Designer cho "Perform"
    Khi tôi chọn "PERFORM" trong [data-testid="harness-type-select"]
    Và tôi chọn "THREE_COLUMN_CONSTELLATION" trong [data-testid="harness-layout-select"]
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Harness" được lưu thành công

  Tình huống: Thêm Section vào region MAIN
    Cho tôi đang ở "Harness" Designer cho "Perform"
    Khi tôi nhấn nút [data-testid="add-section-button"]
    Và tôi nhập sectionRef "CustomerInfo" và chọn region "MAIN"
    Và tôi nhấn nút [data-testid="save-button"]
    Thì danh sách Sections có "CustomerInfo" ở region "MAIN"

  Tình huống: Thêm Action Button Submit
    Cho tôi đang ở "Harness" Designer cho "Perform"
    Khi tôi nhấn nút [data-testid="add-action-button"]
    Và tôi nhập label "Submit" và chọn type "PRIMARY"
    Và tôi nhấn nút [data-testid="save-button"]
    Thì danh sách Action Buttons có "Submit" type "PRIMARY"

  Tình huống: Lỗi validation khi không có Section nào
    Cho tôi đang ở "Harness" Designer cho "EmptyHarness"
    Khi tôi không thêm section nào
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi "Harness phải có ít nhất 1 section"
