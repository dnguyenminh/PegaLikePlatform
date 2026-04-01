# language: vi
@cross-rule-per-spec @rule-declare-datatransform
Tính năng: DataTransform — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa DataTransform và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: DataTransform nested gọi DataTransform khác
    Cho đã có DataTransform "ChildDT" set ".Currency=VND"
    Và đã có DataTransform "ParentDT" với action Apply-DataTransform "ChildDT"
    Khi execute "ParentDT"
    Thì "ChildDT" cũng được execute

  Tình huống: DataTransform được gọi từ FlowAction
    Cho đã có DataTransform "PostProcess" cho class "Work-Loan"
    Và đã có FlowAction "Submit" với postProcessing "PostProcess"
    Khi operator submit
    Thì DataTransform execute sau flow advance
