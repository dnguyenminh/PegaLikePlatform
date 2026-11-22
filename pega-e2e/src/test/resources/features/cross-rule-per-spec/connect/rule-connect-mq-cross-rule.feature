# language: vi
@cross-rule-per-spec @rule-connect-mq
Tính năng: MQ Connector — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa MQ Connector và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: MQ Connector tương tác với "none"
    Cho đã có "MQ Connector" rule trong hệ thống
    Khi "MQ Connector" tương tác với "none"
    Thì tương tác thành công
