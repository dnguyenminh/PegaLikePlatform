# language: vi
@cross-rule-per-spec @rule-connect-sap
Tính năng: SAP Connector — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa SAP Connector và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Activity gọi "SAP Connector"
    Cho đã có "SAP Connector" rule trong hệ thống
    Khi "Activity" sử dụng "SAP Connector"
    Thì tương tác thành công
