# language: vi
@cross-rule-per-spec @rule-parse-excel
Tính năng: Parse Excel — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Parse Excel và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Parse Excel tương tác với "none"
    Cho đã có "Parse Excel" rule trong hệ thống
    Khi "Parse Excel" tương tác với "none"
    Thì tương tác thành công
