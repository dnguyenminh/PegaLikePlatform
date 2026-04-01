# language: vi
@cross-rule-per-spec @rule-admin-jms-transport
Tính năng: JMS Transport — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa JMS Transport và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: JMS Transport hoạt động trong hệ thống
    Cho đã có "JMS Transport" rule trong hệ thống
    Khi "JMS Transport" được sử dụng
    Thì tương tác thành công
