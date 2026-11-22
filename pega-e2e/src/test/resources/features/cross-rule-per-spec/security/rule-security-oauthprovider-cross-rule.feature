# language: vi
@cross-rule-per-spec @rule-security-oauthprovider
Tính năng: OAuth Provider — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa OAuth Provider và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: OAuth Provider tương tác với "none"
    Cho đã có "OAuth Provider" rule trong hệ thống
    Khi "OAuth Provider" tương tác với "none"
    Thì tương tác thành công
