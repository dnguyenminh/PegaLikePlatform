# language: vi
@cross-rule-per-spec @rule-admin-authprofile
Tính năng: Auth Profile — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Auth Profile và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Auth Profile tương tác với "none"
    Cho đã có "Auth Profile" rule trong hệ thống
    Khi "Auth Profile" tương tác với "none"
    Thì tương tác thành công
