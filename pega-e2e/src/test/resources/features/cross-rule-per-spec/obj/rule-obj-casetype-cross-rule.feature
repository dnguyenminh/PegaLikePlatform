# language: vi
@cross-rule-per-spec @rule-obj-casetype
Tính năng: CaseType — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa CaseType và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: CaseType khởi tạo Flow khi vào Stage
    Cho đã có CaseType "PersonalLoan" với Stage "Collect" dùng Flow "CollectFlow"
    Khi case được tạo
    Thì Flow "CollectFlow" được start

  Tình huống: CaseType tạo child case qua CreateCaseShape
    Cho đã có CaseType "LoanApp" với CreateCaseShape tạo child "CreditCheck"
    Khi Flow đến CreateCaseShape
    Thì child case "CreditCheck" được tạo
