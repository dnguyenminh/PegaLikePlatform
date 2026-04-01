# language: vi
@cross-rule-per-spec @rule-declare-casematch
Tính năng: Case Match — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Case Match và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Case Match tương tác với "DecisionTable"
    Cho đã có "Case Match" rule trong hệ thống
    Khi "Case Match" tương tác với "DecisionTable"
    Thì tương tác thành công
