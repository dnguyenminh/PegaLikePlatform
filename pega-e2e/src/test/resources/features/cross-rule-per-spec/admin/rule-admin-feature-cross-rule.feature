# language: vi
@cross-rule-per-spec @rule-admin-feature
Tính năng: Feature Toggle — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Feature Toggle và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Feature Toggle tương tác với "none"
    Cho đã có "Feature Toggle" rule trong hệ thống
    Khi "Feature Toggle" tương tác với "none"
    Thì tương tác thành công
