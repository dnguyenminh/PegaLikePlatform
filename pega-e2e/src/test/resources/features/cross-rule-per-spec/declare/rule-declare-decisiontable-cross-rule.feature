# language: vi
@cross-rule-per-spec @rule-declare-decisiontable
Tính năng: DecisionTable — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa DecisionTable và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: DecisionTable evaluate trong Flow
    Cho đã có DecisionTable "RiskLevel" strategy FIRST_HIT
    Và đã có Flow với DecisionShape sử dụng "RiskLevel"
    Khi evaluate với creditScore=800
    Thì trả về "LOW"

  Tình huống: DecisionTable dùng trong Strategy scoring
    Cho đã có DecisionTable "PropensityScore" cho scoring
    Và đã có Strategy "NBA" với Score component dùng "PropensityScore"
    Khi evaluate Strategy
    Thì DecisionTable cung cấp score
