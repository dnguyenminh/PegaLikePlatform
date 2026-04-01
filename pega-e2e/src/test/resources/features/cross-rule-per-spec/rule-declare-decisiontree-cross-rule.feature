# language: vi
@cross-rule-per-spec @rule-declare-decisiontree
Tính năng: DecisionTree — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa DecisionTree và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: DecisionTree evaluate nested branches
    Cho đã có DecisionTree "LoanApproval" với nested branches
    Khi evaluate với creditScore=750 loanAmount=500000
    Thì traverse tree và trả về kết quả leaf node
