# language: vi
@cross-rule-per-spec @rule-declare-expressions
Tính năng: Declare Expression — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Declare Expression và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Declare Expression tương tác với "DecisionTable"
    Cho đã có "Declare Expression" rule trong hệ thống
    Khi "Declare Expression" tương tác với "DecisionTable"
    Thì tương tác thành công
