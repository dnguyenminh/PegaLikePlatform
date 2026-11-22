# language: vi
@cross-rule-per-spec @rule-connect-ejb
Tính năng: EJB Connector — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa EJB Connector và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: EJB Connector tương tác với "none"
    Cho đã có "EJB Connector" rule trong hệ thống
    Khi "EJB Connector" tương tác với "none"
    Thì tương tác thành công
