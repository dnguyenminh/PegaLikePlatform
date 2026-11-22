# language: vi
@cross-rule-per-spec @rule-security-samlauthprofile
Tính năng: SAML Auth Profile — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa SAML Auth Profile và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: SAML Auth Profile tương tác với "none"
    Cho đã có "SAML Auth Profile" rule trong hệ thống
    Khi "SAML Auth Profile" tương tác với "none"
    Thì tương tác thành công
