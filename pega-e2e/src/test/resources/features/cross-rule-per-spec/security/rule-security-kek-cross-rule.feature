# language: vi
@cross-rule-per-spec @rule-security-kek
Tính năng: Encryption Key — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Encryption Key và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Encryption Key tương tác với "none"
    Cho đã có "Encryption Key" rule trong hệ thống
    Khi "Encryption Key" tương tác với "none"
    Thì tương tác thành công
