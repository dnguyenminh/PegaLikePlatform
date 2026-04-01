# language: vi
@cross-rule-per-spec @rule-obj-mapping
Tính năng: Mapping — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Mapping và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Mapping dùng trong Connector response
    Cho đã có Parse JSON mapping "CustomerMap"
    Và đã có Connector REST với responseMapping "CustomerMap"
    Khi Connector execute
    Thì response parsed vào clipboard qua Mapping
