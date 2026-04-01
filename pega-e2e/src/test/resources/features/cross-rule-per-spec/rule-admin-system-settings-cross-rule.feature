# language: vi
@cross-rule-per-spec @rule-admin-system-settings
Tính năng: Dynamic System Settings — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Dynamic System Settings và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Dynamic System Settings tương tác với "none"
    Cho đã có "Dynamic System Settings" rule trong hệ thống
    Khi "Dynamic System Settings" tương tác với "none"
    Thì tương tác thành công
