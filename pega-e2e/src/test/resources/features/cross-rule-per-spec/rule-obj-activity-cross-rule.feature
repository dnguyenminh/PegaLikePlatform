# language: vi
@cross-rule-per-spec @rule-obj-activity
Tính năng: Activity — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Activity và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Activity gọi "Activity con qua Call step"
    Cho đã có Activity "CalcRate" cho class "Work-Loan"
    Và đã có Activity "ProcessLoan" gọi Activity "CalcRate" qua Call step
    Khi tôi execute Activity "ProcessLoan"
    Thì Activity con "CalcRate" được execute

  Tình huống: Activity gọi DataTransform qua Apply-DataTransform
    Cho đã có DataTransform "InitDefaults" cho class "Work-Loan"
    Và đã có Activity "Setup" với step Apply-DataTransform "InitDefaults"
    Khi tôi execute Activity "Setup"
    Thì DataTransform "InitDefaults" được execute

  Tình huống: Activity gọi "REST Connector"
    Cho đã có Connector REST "CustomerAPI"
    Và đã có Activity "FetchData" với step Connect-REST "CustomerAPI"
    Khi tôi execute Activity "FetchData"
    Thì Connector được gọi

  Tình huống: Flow gọi "Activity qua UtilityShape"
    Cho đã có Activity "AutoProcess" cho class "Work-Loan"
    Và đã có Flow với UtilityShape referencing "AutoProcess"
    Khi Flow đến UtilityShape
    Thì Activity "AutoProcess" được execute
