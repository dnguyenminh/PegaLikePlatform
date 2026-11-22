# language: vi
@cross-rule-per-spec @rule-connect-cmis
Tính năng: CMIS Connector — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa CMIS Connector và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Activity gọi "CMIS Connector"
    Cho đã có "CMIS Connector" rule trong hệ thống
    Khi "Activity" sử dụng "CMIS Connector"
    Thì tương tác thành công
