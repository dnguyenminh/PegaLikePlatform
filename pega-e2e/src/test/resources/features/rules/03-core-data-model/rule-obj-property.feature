# language: vi
@ui @designer @rule-obj-property
Tính năng: Tạo và quản lý Property trong Dev Studio
  Là một System Architect trên BPM Platform
  Tôi muốn tạo Property cho Data Type qua Dev Studio
  Để định nghĩa các trường dữ liệu nghiệp vụ

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"
    Và tôi đang ở trang Dev Studio "/studio/"
    Và class "MyApp-Data-Customer" đã tồn tại trong hệ thống

  Tình huống: Tạo property TEXT đơn giản
    Khi tôi điều hướng đến "/studio/generic/Rule-Obj-Property/MyApp-Data-Customer/new"
    Và tôi nhập tên property "FirstName" vào [data-testid="property-name-input"]
    Và tôi chọn loại "TEXT" từ dropdown [data-testid="property-type-select"]
    Và tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo "Property đã được tạo thành công"
    Và property "FirstName" có type "TEXT" và mode "SINGLE"

  Tình huống: Tạo property INTEGER với mode LIST
    Khi tôi điều hướng đến "/studio/generic/Rule-Obj-Property/MyApp-Data-Customer/new"
    Và tôi nhập tên property "LuckyNumbers" vào [data-testid="property-name-input"]
    Và tôi chọn loại "INTEGER" từ dropdown [data-testid="property-type-select"]
    Và tôi chọn mode "LIST" từ dropdown [data-testid="property-mode-select"]
    Và tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo "Property đã được tạo thành công"
    Và property "LuckyNumbers" có type "INTEGER" và mode "LIST"

  Tình huống: Tạo property DATE bắt buộc
    Khi tôi điều hướng đến "/studio/generic/Rule-Obj-Property/MyApp-Data-Customer/new"
    Và tôi nhập tên property "DateOfBirth" vào [data-testid="property-name-input"]
    Và tôi chọn loại "DATE" từ dropdown [data-testid="property-type-select"]
    Và tôi đánh dấu checkbox "Required" [data-testid="property-required-checkbox"]
    Và tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo "Property đã được tạo thành công"
    Và property "DateOfBirth" được đánh dấu là bắt buộc

  Tình huống: Tạo property PAGE_LIST với referenceType
    Khi tôi điều hướng đến "/studio/generic/Rule-Obj-Property/MyApp-Data-Customer/new"
    Và tôi nhập tên property "Addresses" vào [data-testid="property-name-input"]
    Và tôi chọn loại "EMBEDDED_DATA" từ dropdown [data-testid="property-type-select"]
    Và tôi chọn mode "PAGE_LIST" từ dropdown [data-testid="property-mode-select"]
    Và tôi nhập reference type "MyApp-Data-Address" vào [data-testid="property-reference-type-input"]
    Và tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo "Property đã được tạo thành công"
    Và property "Addresses" có mode "PAGE_LIST" và referenceType "MyApp-Data-Address"

  Tình huống: Chỉnh sửa property hiện có
    Cho property "FirstName" đã tồn tại trong class "MyApp-Data-Customer"
    Khi tôi điều hướng đến "/studio/generic/Rule-Obj-Property/MyApp-Data-Customer/FirstName"
    Thì tôi thấy trang Property Designer với tên "FirstName"
    Khi tôi nhập display label "Tên" vào [data-testid="property-display-label-input"]
    Và tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo "Property đã được cập nhật thành công"

  Tình huống: Lỗi validation khi tên property trống
    Khi tôi điều hướng đến "/studio/generic/Rule-Obj-Property/MyApp-Data-Customer/new"
    Và tôi để trống ô [data-testid="property-name-input"]
    Và tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo lỗi "Tên property không được để trống" trên ô [data-testid="property-name-input"]
