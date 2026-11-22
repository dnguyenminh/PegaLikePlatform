# language: vi
@cross-rule-per-spec @rule-obj-flow
Tính năng: Flow — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Flow và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Flow gọi "When Rule qua DecisionShape"
    Cho đã có When Rule "IsApproved" cho class "Work-Loan"
    Và đã có Flow với DecisionShape sử dụng "IsApproved"
    Khi Flow đến DecisionShape
    Thì When Rule được evaluate và chọn nhánh

  Tình huống: Flow gọi "Activity qua UtilityShape"
    Cho đã có Activity "Notify" cho class "Work-Loan"
    Và đã có Flow với UtilityShape referencing "Notify"
    Khi Flow đến UtilityShape
    Thì Activity được execute

  Tình huống: Flow gọi child Flow qua SubProcessShape
    Cho đã có Flow "ChildFlow" đơn giản
    Và đã có Flow "ParentFlow" với SubProcessShape referencing "ChildFlow"
    Khi Flow đến SubProcessShape
    Thì child FlowInstance được tạo

  Tình huống: Flow attach SLA cho Assignment
    Cho đã có SLA "DefaultSLA" với goal 2 giờ
    Và đã có Flow với AssignmentShape có SLA "DefaultSLA"
    Khi assignment được tạo
    Thì SLA instance tracking active
