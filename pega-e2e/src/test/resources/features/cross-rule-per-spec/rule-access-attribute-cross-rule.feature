# language: vi
@cross-rule-per-spec @rule-access-attribute
Tính năng: ABAC Attribute — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa ABAC Attribute và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: ABAC Attribute tương tác với "When Rule"
    Cho đã có "ABAC Attribute" rule trong hệ thống
    Khi "ABAC Attribute" tương tác với "When Rule"
    Thì tương tác thành công
