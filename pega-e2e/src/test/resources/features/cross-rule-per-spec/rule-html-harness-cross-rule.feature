# language: vi
@cross-rule-per-spec @rule-html-harness
Tính năng: Harness — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Harness và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Harness chứa multiple Sections
    Cho đã có Section "Info" và Section "Details"
    Và đã có Harness "Perform" với 2 sections trong regions
    Khi render Harness
    Thì cả 2 sections render đúng region
