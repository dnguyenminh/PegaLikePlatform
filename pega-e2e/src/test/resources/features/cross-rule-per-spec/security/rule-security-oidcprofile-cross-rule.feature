# language: vi
@cross-rule-per-spec @rule-security-oidcprofile
Tính năng: OIDC Profile — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa OIDC Profile và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: OIDC Profile tương tác với "none"
    Cho đã có "OIDC Profile" rule trong hệ thống
    Khi "OIDC Profile" tương tác với "none"
    Thì tương tác thành công
