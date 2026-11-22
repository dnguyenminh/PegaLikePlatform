# language: vi
@cross-rule-per-spec @rule-access-role-obj
Tính năng: Access Role Object — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Access Role Object và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Access Role Object tương tác với "Class"
    Cho đã có "Access Role Object" rule trong hệ thống
    Khi "Access Role Object" tương tác với "Class"
    Thì tương tác thành công
