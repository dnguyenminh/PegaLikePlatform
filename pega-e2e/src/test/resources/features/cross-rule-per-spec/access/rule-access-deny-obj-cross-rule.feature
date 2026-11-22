# language: vi
@cross-rule-per-spec @rule-access-deny-obj
Tính năng: Access Deny Rule — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Access Deny Rule và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Access Deny Rule tương tác với "none"
    Cho đã có "Access Deny Rule" rule trong hệ thống
    Khi "Access Deny Rule" tương tác với "none"
    Thì tương tác thành công
