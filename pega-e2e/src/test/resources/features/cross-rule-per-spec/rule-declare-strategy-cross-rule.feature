# language: vi
@cross-rule-per-spec @rule-declare-strategy
Tính năng: Strategy — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Strategy và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Strategy dùng DecisionTable và AdaptiveModel
    Cho đã có DecisionTable "Score" và AdaptiveModel "Churn"
    Và đã có Strategy "NBA" với Score components
    Khi evaluate Strategy
    Thì pipeline DataImport→Filter→Score→Prioritize→Output
