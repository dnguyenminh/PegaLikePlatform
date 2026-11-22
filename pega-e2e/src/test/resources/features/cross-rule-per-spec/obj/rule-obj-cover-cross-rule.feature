# language: vi
@cross-rule-per-spec @rule-obj-cover
Tính năng: Cover Case — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Cover Case và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Cover Case tương tác với "CaseType"
    Cho đã có "Cover Case" rule trong hệ thống
    Khi "Cover Case" tương tác với "CaseType"
    Thì tương tác thành công
