# language: vi
@cross-rule-per-spec @rule-connect-odata
Tính năng: OData Connector — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa OData Connector và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: system gọi "OData Connector"
    Cho đã có "OData Connector" rule trong hệ thống
    Khi "hệ thống" sử dụng "OData Connector"
    Thì tương tác thành công
