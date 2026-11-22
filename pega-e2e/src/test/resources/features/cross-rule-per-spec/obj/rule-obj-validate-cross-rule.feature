# language: vi
@cross-rule-per-spec @rule-obj-validate
Tính năng: Validation Rule — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Validation Rule và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Validation Rule tương tác với "When Rule"
    Cho đã có "Validation Rule" rule trong hệ thống
    Khi "Validation Rule" tương tác với "When Rule"
    Thì tương tác thành công
