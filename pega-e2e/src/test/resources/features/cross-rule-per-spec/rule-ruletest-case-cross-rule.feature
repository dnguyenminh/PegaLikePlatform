# language: vi
@cross-rule-per-spec @rule-ruletest-case
Tính năng: Rule Test Case — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Rule Test Case và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Rule Test Case tương tác với "DecisionTable/Activity/When"
    Cho đã có "Rule Test Case" rule trong hệ thống
    Khi "Rule Test Case" tương tác với "DecisionTable/Activity/When"
    Thì tương tác thành công
