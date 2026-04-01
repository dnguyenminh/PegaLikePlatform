# language: vi
@cross-rule @flow-integration
Tính năng: Flow tích hợp với Decision, Activity, DataTransform, SLA
  Flow Engine điều phối các rule types khác trong quá trình xử lý case.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Flow → DecisionShape → When Rule evaluation → branch
    Cho đã có When Rule "IsApproved" cho class "Work-Loan" với condition ".ApprovalStatus == 'Approved'"
    Và đã có Flow "ApprovalFlow" với shapes:
      | shapeId | type       | config                    |
      | start   | START      |                           |
      | decide  | DECISION   | whenRule=IsApproved       |
      | approve | END        | status=Resolved-Completed |
      | reject  | END        | status=Resolved-Rejected  |
    Và Flow có connectors:
      | from   | to      | label | whenRule   |
      | start  | decide  |       |            |
      | decide | approve | Yes   | IsApproved |
      | decide | reject  | No    |            |
    Khi tôi start Flow "ApprovalFlow" cho case với data ".ApprovalStatus=Approved"
    Thì Flow advance qua DecisionShape và chọn nhánh "Yes"
    Và case status là "Resolved-Completed"

  Tình huống: Flow → AssignmentShape → FlowAction → DataTransform pre/post processing
    Cho đã có DataTransform "PreValidate" cho class "Work-Loan" với actions:
      | type | target     | source |
      | SET  | .Validated | true   |
    Và đã có DataTransform "PostProcess" cho class "Work-Loan" với actions:
      | type | target     | source    |
      | SET  | .Processed | true      |
    Và đã có FlowAction "SubmitAction" với:
      | preProcessing  | PostProcess: PreValidate  |
      | postProcessing | PostProcess: PostProcess  |
    Và đã có Flow "CollectFlow" với AssignmentShape referencing FlowAction "SubmitAction"
    Khi tôi complete assignment với FlowAction "SubmitAction"
    Thì DataTransform "PreValidate" đã được execute
    Và DataTransform "PostProcess" đã được execute

  Tình huống: Flow → UtilityShape → Activity execution
    Cho đã có Activity "SendNotification" cho class "Work-Loan" với steps:
      | stepNumber | method       | target                |
      | 1          | Property-Set | .NotificationSent=true |
    Và đã có Flow "NotifyFlow" với UtilityShape referencing Activity "SendNotification"
    Khi tôi start Flow "NotifyFlow" cho case
    Thì Activity "SendNotification" đã được execute
    Và property ".NotificationSent" có giá trị "true"

  Tình huống: Flow → SubProcessShape → child Flow execution
    Cho đã có Flow "ChildFlow" với Start → End (simple)
    Và đã có Flow "ParentFlow" với SubProcessShape referencing "ChildFlow"
    Khi tôi start Flow "ParentFlow" cho case
    Thì child FlowInstance được tạo cho "ChildFlow"
    Và parent Flow chờ child hoàn thành

  Tình huống: Flow với SLA attached → escalation khi vượt deadline
    Cho đã có SLA "UrgentSLA" với goal 1 giờ và deadline 2 giờ
    Và đã có Flow "SLAFlow" với AssignmentShape có SLA "UrgentSLA"
    Khi tôi start Flow "SLAFlow" cho case
    Thì SLA instance được tạo với goal_at và deadline_at
    Và assignment có SLA tracking active
