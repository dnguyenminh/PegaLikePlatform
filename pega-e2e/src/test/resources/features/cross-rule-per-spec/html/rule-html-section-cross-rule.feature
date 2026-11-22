# language: vi
@cross-rule-per-spec @rule-html-section
Tính năng: Section — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Section và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Section field visibility qua When Rule
    Cho đã có When Rule "IsVIP" cho class "Work-Loan"
    Và đã có Section với field visible khi "IsVIP"
    Khi render với VIP data
    Thì field hiển thị

  Tình huống: Section Dropdown từ DataPage
    Cho đã có DataPage "D_Options" trả về list
    Và đã có Section với Dropdown sourced từ "D_Options"
    Khi render Section
    Thì Dropdown có options
