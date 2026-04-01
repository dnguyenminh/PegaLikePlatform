# language: vi
@cross-rule-per-spec @rule-obj-flowaction
Tính năng: FlowAction — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa FlowAction và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: FlowAction gọi DataTransform pre-processing
    Cho đã có DataTransform "PreValidate" cho class "Work-Loan"
    Và đã có FlowAction "Submit" với preProcessing DataTransform "PreValidate"
    Khi operator submit assignment
    Thì DataTransform "PreValidate" execute trước flow advance

  Tình huống: FlowAction gọi "Validation Rule"
    Cho đã có Validation Rule "CheckRequired" cho class "Work-Loan"
    Và đã có FlowAction "Submit" với validateForm=true
    Khi operator submit với data thiếu
    Thì validation error hiển thị
