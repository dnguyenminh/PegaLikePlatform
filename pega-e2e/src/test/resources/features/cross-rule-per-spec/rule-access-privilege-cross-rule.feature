# language: vi
@cross-rule-per-spec @rule-access-privilege
Tính năng: Privilege Token — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Privilege Token và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Privilege Token tương tác với "none"
    Cho đã có "Privilege Token" rule trong hệ thống
    Khi "Privilege Token" tương tác với "none"
    Thì tương tác thành công
