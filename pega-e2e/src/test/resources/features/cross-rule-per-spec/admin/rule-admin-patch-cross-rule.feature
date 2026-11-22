# language: vi
@cross-rule-per-spec @rule-admin-patch
Tính năng: Hotfix Patch — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Hotfix Patch và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Hotfix Patch tương tác với "Rule"
    Cho đã có "Hotfix Patch" rule trong hệ thống
    Khi "Hotfix Patch" tương tác với "Rule"
    Thì tương tác thành công
