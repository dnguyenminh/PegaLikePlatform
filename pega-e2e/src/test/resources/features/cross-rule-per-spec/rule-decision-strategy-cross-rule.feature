# language: vi
@cross-rule-per-spec @rule-decision-strategy
Tính năng: Decision Strategy — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Decision Strategy và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Decision Strategy tương tác với "DataPage"
    Cho đã có "Decision Strategy" rule trong hệ thống
    Khi "Decision Strategy" tương tác với "DataPage"
    Thì tương tác thành công
