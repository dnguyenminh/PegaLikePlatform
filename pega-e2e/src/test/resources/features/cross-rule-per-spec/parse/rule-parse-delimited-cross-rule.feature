# language: vi
@cross-rule-per-spec @rule-parse-delimited
Tính năng: Parse Delimited — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Parse Delimited và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Parse Delimited tương tác với "none"
    Cho đã có "Parse Delimited" rule trong hệ thống
    Khi "Parse Delimited" tương tác với "none"
    Thì tương tác thành công
