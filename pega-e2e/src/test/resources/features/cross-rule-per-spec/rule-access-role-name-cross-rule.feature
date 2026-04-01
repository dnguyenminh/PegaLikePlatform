# language: vi
@cross-rule-per-spec @rule-access-role-name
Tính năng: Access Role Name — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Access Role Name và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Access Role Name tương tác với "Privilege"
    Cho đã có "Access Role Name" rule trong hệ thống
    Khi "Access Role Name" tương tác với "Privilege"
    Thì tương tác thành công
