# language: vi
@ui @designer @rule-html-section
Tính năng: Thiết kế Section trong Dev Studio
  Là một System Architect, tôi muốn tạo UI Sections để xây dựng form cho Case Worker

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Section Designer và thấy layout + fields
    Khi tôi điều hướng đến "/studio/ui-section-designer/Data-Customer/CustomerInfo"
    Thì tôi thấy form [data-testid="section-designer-form"]

  Tình huống: Thêm field TextInput required vào Section
    Cho tôi đang ở "Section" Designer cho "CustomerInfo"
    Khi tôi thêm field mới với controlType "TEXT_INPUT" và property ".CustomerName"
    Và tôi tick checkbox "Required" cho field
    Và tôi nhấn nút [data-testid="save-button"]
    Thì Section được lưu với field ".CustomerName" required

  Tình huống: Thêm Dropdown field với dataSource
    Cho tôi đang ở "Section" Designer cho "LoanForm"
    Khi tôi thêm field mới với controlType "DROPDOWN" và property ".LoanType"
    Và tôi cấu hình dataSource "D_LoanTypeList" cho field
    Và tôi nhấn nút [data-testid="save-button"]
    Thì Section được lưu với Dropdown field có dataSource

  Tình huống: Cấu hình layout 2 cột
    Cho tôi đang ở "Section" Designer cho "AddressSection"
    Khi tôi chọn layout type "INLINE_GRID_DOUBLE" với 2 columns
    Và tôi nhấn nút [data-testid="save-button"]
    Thì Section có layout 2 cột

  Tình huống: Lỗi validation khi Section không có fields
    Cho tôi đang ở "Section" Designer cho "EmptySection"
    Khi tôi không thêm field nào
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi "Section phải có ít nhất 1 field"
