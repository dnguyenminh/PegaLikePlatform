# language: vi
@cross-rule-per-spec @rule-connect-jms
Tính năng: JMS Connector — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa JMS Connector và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: JMS Connector tương tác với "none"
    Cho đã có "JMS Connector" rule trong hệ thống
    Khi "JMS Connector" tương tác với "none"
    Thì tương tác thành công
