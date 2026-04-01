# language: vi
@cross-rule-per-spec @rule-obj-correspondence
Tính năng: Correspondence — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Correspondence và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Correspondence dùng DataTransform prepare variables
    Cho đã có DataTransform "PrepareVars" cho email variables
    Và đã có Correspondence "ApprovalEmail" dùng "PrepareVars"
    Khi send Correspondence
    Thì DataTransform execute trước và variables resolved
