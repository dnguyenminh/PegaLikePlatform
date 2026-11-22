# language: vi
@cross-rule-per-spec @rule-parse-json
Tính năng: Parse JSON — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Parse JSON và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Parse JSON tương tác với "none"
    Cho đã có "Parse JSON" rule trong hệ thống
    Khi "Parse JSON" tương tác với "none"
    Thì tương tác thành công
