# language: vi
@ui @designer @rule-declare-pages
Tính năng: Tạo và quản lý Data Page trong Dev Studio
  Là một System Architect trên BPM Platform
  Tôi muốn tạo Data Page qua Dev Studio
  Để cấu hình cách truy xuất và cache dữ liệu tại runtime

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"
    Và tôi đang ở trang Dev Studio "/studio/"

  Tình huống: Tạo Data Page LIST với Connector source
    Khi tôi điều hướng đến "/studio/generic/Rule-Declare-Pages/MyApp-Data/new"
    Và tôi nhập tên "D_CustomerList" vào [data-testid="data-page-name-input"]
    Và tôi chọn structure "LIST" từ dropdown
    Và tôi chọn data type "Customer" từ dropdown
    Và tôi chọn scope "REQUESTOR" từ dropdown
    Và tôi chọn data source type "Connector"
    Và tôi chọn connector "GetCustomersAPI" từ dropdown source
    Và tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo "Data Page đã được tạo thành công"
    Và data page "D_CustomerList" có structure "LIST" và scope "REQUESTOR"

  Tình huống: Tạo Data Page SINGLE với Report source
    Khi tôi điều hướng đến "/studio/generic/Rule-Declare-Pages/MyApp-Data/new"
    Và tôi nhập tên "D_CurrentCustomer" vào [data-testid="data-page-name-input"]
    Và tôi chọn structure "SINGLE" từ dropdown
    Và tôi chọn data type "Customer" từ dropdown
    Và tôi chọn scope "THREAD" từ dropdown
    Và tôi chọn data source type "Report"
    Và tôi chọn report "CustomerByIdReport" từ dropdown source
    Và tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo "Data Page đã được tạo thành công"

  Tình huống: Cấu hình refresh strategy TimedRefresh
    Cho data page "D_CustomerList" đã tồn tại
    Khi tôi điều hướng đến "/studio/generic/Rule-Declare-Pages/MyApp-Data/D_CustomerList"
    Và tôi chọn refresh strategy "Timed Refresh" từ dropdown
    Và tôi nhập interval "300" giây vào ô refresh interval
    Và tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo "Data Page đã được cập nhật thành công"
    Và data page có refresh strategy "TimedRefresh" với interval 300 giây

  Tình huống: Cấu hình refresh strategy OnInputChange
    Cho data page "D_CurrentCustomer" đã tồn tại
    Khi tôi điều hướng đến "/studio/generic/Rule-Declare-Pages/MyApp-Data/D_CurrentCustomer"
    Và tôi chọn refresh strategy "On Input Change" từ dropdown
    Và tôi thêm watched property ".Customer.ID" vào danh sách
    Và tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo "Data Page đã được cập nhật thành công"

  Tình huống: Lỗi validation khi tên Data Page không có prefix D_
    Khi tôi điều hướng đến "/studio/generic/Rule-Declare-Pages/MyApp-Data/new"
    Và tôi nhập tên "CustomerList" vào [data-testid="data-page-name-input"]
    Và tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo lỗi "Tên Data Page phải bắt đầu bằng 'D_'" trên ô [data-testid="data-page-name-input"]

  Tình huống: Chỉnh sửa Data Page hiện có — thay đổi scope
    Cho data page "D_LookupCountry" đã tồn tại với scope "THREAD"
    Khi tôi điều hướng đến "/studio/generic/Rule-Declare-Pages/MyApp-Data/D_LookupCountry"
    Thì tôi thấy trang Data Page Designer với tên "D_LookupCountry"
    Và scope hiện tại là "THREAD"
    Khi tôi chọn scope "NODE" từ dropdown
    Và tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo "Data Page đã được cập nhật thành công"
    Và data page có scope "NODE"
