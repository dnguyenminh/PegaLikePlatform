# language: vi
@cross-rule-per-spec @rule-parse-structured
Tính năng: Parse Structured — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Parse Structured và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Parse Structured tương tác với "none"
    Cho đã có "Parse Structured" rule trong hệ thống
    Khi "Parse Structured" tương tác với "none"
    Thì tương tác thành công
