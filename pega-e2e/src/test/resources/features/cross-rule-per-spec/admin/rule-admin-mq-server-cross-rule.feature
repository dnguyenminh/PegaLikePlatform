# language: vi
@cross-rule-per-spec @rule-admin-mq-server
Tính năng: MQ Server — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa MQ Server và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: MQ Server hoạt động trong hệ thống
    Cho đã có "MQ Server" rule trong hệ thống
    Khi "MQ Server" được sử dụng
    Thì tương tác thành công
