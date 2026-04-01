# language: vi
@ui @designer @rule-obj-casetype
Tính năng: Thiết kế Case Type trong Dev Studio
  Là một System Architect trên BPM Platform
  Tôi muốn thiết kế Case Type qua Case Type Designer
  Để cấu hình vòng đời case với stages, processes và data model

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"
    Và tôi đang ở trang Dev Studio "/studio/"

  Tình huống: Mở Case Type Designer và thấy 4 tabs chính
    Khi tôi điều hướng đến "/studio/generic/Rule-Obj-CaseType/MyApp-Work/PersonalLoan"
    Thì tôi thấy trang Case Type Designer
    Và tôi thấy 4 tabs: "Workflow", "Data Model", "Views", "Settings"
    Và tab "Workflow" đang được chọn mặc định
    Và tôi thấy ô nhập tên case type [data-testid="case-type-name-input"]

  Tình huống: Thêm Stage và Process vào Case Type
    Cho tôi đang ở "Case Type" Designer cho "PersonalLoan"
    Khi tôi nhấn nút [data-testid="add-stage-button"]
    Và tôi nhập tên stage "Thu Thập Hồ Sơ"
    Thì stage "Thu Thập Hồ Sơ" xuất hiện trong pipeline
    Khi tôi click vào stage "Thu Thập Hồ Sơ"
    Và tôi nhấn nút "Add Process"
    Và tôi nhập tên process "Nhập Thông Tin Khách Hàng"
    Thì process "Nhập Thông Tin Khách Hàng" xuất hiện trong stage "Thu Thập Hồ Sơ"
    Khi tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo "Case Type đã được lưu thành công"

  Tình huống: Cấu hình stage transition Auto
    Cho tôi đang ở "Case Type" Designer cho "PersonalLoan"
    Và stage "Thu Thập Hồ Sơ" đã tồn tại trong pipeline
    Khi tôi click vào stage "Thu Thập Hồ Sơ"
    Và Context Panel slide ra từ phải
    Và tôi chọn transition type "Auto" từ dropdown stage transition
    Và tôi chọn next stage "Thẩm Định" từ dropdown
    Và tôi nhấn nút [data-testid="save-button"]
    Thì stage "Thu Thập Hồ Sơ" có transition type "AUTO" đến "Thẩm Định"

  Tình huống: Cấu hình stage transition Conditional
    Cho tôi đang ở "Case Type" Designer cho "PersonalLoan"
    Và stage "Thẩm Định" đã tồn tại trong pipeline
    Khi tôi click vào stage "Thẩm Định"
    Và tôi chọn transition type "Conditional" từ dropdown stage transition
    Và tôi nhập biểu thức điều kiện ".LoanAmount > 500000000"
    Và tôi chọn next stage "Phê Duyệt Cấp Cao" từ dropdown
    Và tôi nhấn nút [data-testid="save-button"]
    Thì stage "Thẩm Định" có transition type "CONDITIONAL"

  Tình huống: Thêm Alternate Stage cho Rejection
    Cho tôi đang ở "Case Type" Designer cho "PersonalLoan"
    Khi tôi nhấn nút "Add Alternate Stage"
    Và tôi nhập tên stage "Từ Chối"
    Và tôi chọn stage type "ALTERNATE"
    Thì stage "Từ Chối" xuất hiện trong khu vực Alternate Stages bên dưới pipeline
    Khi tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo "Case Type đã được lưu thành công"

  Tình huống: Chuyển sang tab Data Model và thêm field
    Cho tôi đang ở "Case Type" Designer cho "PersonalLoan"
    Khi tôi click tab "Data Model"
    Thì tôi thấy bảng Properties với cột Field Name, Type, ID
    Khi tôi nhấn nút "+ Add Field"
    Và tôi nhập tên field "LoanAmount" với type "DECIMAL"
    Và tôi đánh dấu field là "Required"
    Và tôi nhấn nút [data-testid="save-button"]
    Thì field "LoanAmount" xuất hiện trong bảng Data Model

  Tình huống: Lỗi validation khi tên Case Type trống
    Khi tôi điều hướng đến "/studio/generic/Rule-Obj-CaseType/MyApp-Work/new"
    Và tôi để trống ô [data-testid="case-type-name-input"]
    Và tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo lỗi "Tên Case Type không được để trống"
