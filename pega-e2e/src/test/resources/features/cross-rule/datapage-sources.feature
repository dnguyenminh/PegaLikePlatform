# language: vi
@cross-rule @datapage-integration
Tính năng: DataPage tích hợp với Connector, Activity, DataTransform, Report
  DataPage là lớp truy cập dữ liệu có cache (Data Virtualization).
  Nó có thể lấy dữ liệu từ nhiều nguồn khác nhau.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: DataPage sourced từ REST Connector
    Cho đã có Connector "GetCustomerList" loại REST với endpoint "https://api.example.com/customers"
    Và đã có DataPage "D_CustomerList" với source type "CONNECTOR" và connector "GetCustomerList"
    Khi tôi load DataPage "D_CustomerList"
    Thì DataPage trả về dữ liệu (hoặc connector error)

  Tình huống: DataPage sourced từ Activity
    Cho đã có Activity "LoadProducts" cho class "Data-Product" với steps:
      | stepNumber | method       | target              |
      | 1          | Property-Set | .ProductName=Loan   |
    Và đã có DataPage "D_ProductList" với source type "ACTIVITY" và activity "LoadProducts"
    Khi tôi load DataPage "D_ProductList"
    Thì DataPage trả về dữ liệu (hoặc activity error)

  Tình huống: DataPage sourced từ Report Definition
    Cho đã có Report "OpenCasesReport" cho class "Work-" với columns "caseId,status,urgency"
    Và đã có DataPage "D_OpenCases" với source type "REPORT" và report "OpenCasesReport"
    Khi tôi load DataPage "D_OpenCases"
    Thì DataPage trả về dữ liệu (hoặc report error)

  Tình huống: DataPage với DataTransform cho post-processing
    Cho đã có DataTransform "EnrichCustomer" cho class "Data-Customer" với actions:
      | type | target       | source                |
      | SET  | .FullName    | .FirstName + .LastName |
    Và đã có DataPage "D_Customer" với source type "CONNECTOR" và connector "GetCustomerAPI"
    Và DataPage "D_Customer" có post-load DataTransform "EnrichCustomer"
    Khi tôi load DataPage "D_Customer"
    Thì DataPage trả về dữ liệu (hoặc error)

  Tình huống: DataPage cache behavior — RELOAD_ONCE chỉ gọi source 1 lần
    Cho đã có DataPage "D_CachedList" với source type "CONNECTOR" và refresh "RELOAD_ONCE"
    Khi tôi load DataPage "D_CachedList" 3 lần liên tiếp
    Thì source chỉ được gọi 1 lần (2 lần sau từ cache)

  Tình huống: DataPage cache behavior — NO_CACHE luôn gọi source
    Cho đã có DataPage "D_FreshData" với source type "CONNECTOR" và refresh "NO_CACHE"
    Khi tôi load DataPage "D_FreshData" 3 lần liên tiếp
    Thì source được gọi 3 lần
