# language: vi
@cross-rule-per-spec @rule-obj-organization
Tính năng: Organization — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Organization và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Org → AccessGroup → Ruleset stack
    Cho đã có Organization với Application và AccessGroup
    Khi operator login
    Thì ruleset stack từ AccessGroup xác định Rule Resolution priority
