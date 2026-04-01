# language: vi
@cross-rule-per-spec @rule-declare-onchange
Tính năng: Declare OnChange — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Declare OnChange và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Declare OnChange tương tác với "DataTransform"
    Cho đã có "Declare OnChange" rule trong hệ thống
    Khi "Declare OnChange" tương tác với "DataTransform"
    Thì tương tác thành công
