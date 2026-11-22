# language: vi
@cross-rule-per-spec @rule-admin-mq-message
Tính năng: MQ Message — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa MQ Message và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: MQ Message hoạt động trong hệ thống
    Cho đã có "MQ Message" rule trong hệ thống
    Khi "MQ Message" được sử dụng
    Thì tương tác thành công
