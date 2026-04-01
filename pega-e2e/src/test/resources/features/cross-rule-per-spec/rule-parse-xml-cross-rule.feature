# language: vi
@cross-rule-per-spec @rule-parse-xml
Tính năng: Parse XML — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Parse XML và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Parse XML tương tác với "none"
    Cho đã có "Parse XML" rule trong hệ thống
    Khi "Parse XML" tương tác với "none"
    Thì tương tác thành công
