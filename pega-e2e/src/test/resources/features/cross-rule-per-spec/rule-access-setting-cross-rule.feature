# language: vi
@cross-rule-per-spec @rule-access-setting
Tính năng: Access Setting — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Access Setting và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Access Setting tương tác với "none"
    Cho đã có "Access Setting" rule trong hệ thống
    Khi "Access Setting" tương tác với "none"
    Thì tương tác thành công
