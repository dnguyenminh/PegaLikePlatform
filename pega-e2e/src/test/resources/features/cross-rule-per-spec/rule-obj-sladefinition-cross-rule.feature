# language: vi
@cross-rule-per-spec @rule-obj-sladefinition
Tính năng: SLA Definition — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa SLA Definition và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: SLA Definition tương tác với "Activity"
    Cho đã có "SLA Definition" rule trong hệ thống
    Khi "SLA Definition" tương tác với "Activity"
    Thì tương tác thành công
