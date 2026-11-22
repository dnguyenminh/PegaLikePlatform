# language: vi
@cross-rule-per-spec @rule-obj-report
Tính năng: Report — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Report và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Report dùng làm DataPage source
    Cho đã có Report "OpenCases" cho class "Work-"
    Và đã có DataPage "D_OpenCases" sourced từ Report
    Khi load DataPage
    Thì Report query execute
