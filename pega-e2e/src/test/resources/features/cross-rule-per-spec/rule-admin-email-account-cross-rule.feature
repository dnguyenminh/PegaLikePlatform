# language: vi
@cross-rule-per-spec @rule-admin-email-account
Tính năng: Email Account — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Email Account và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Email Account hoạt động trong hệ thống
    Cho đã có "Email Account" rule trong hệ thống
    Khi "Email Account" được sử dụng
    Thì tương tác thành công
