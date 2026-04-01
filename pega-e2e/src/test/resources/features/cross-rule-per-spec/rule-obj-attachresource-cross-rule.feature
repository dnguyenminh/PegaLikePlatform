# language: vi
@cross-rule-per-spec @rule-obj-attachresource
Tính năng: Attach Resource — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Attach Resource và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Attach Resource tương tác với "none"
    Cho đã có "Attach Resource" rule trong hệ thống
    Khi "Attach Resource" tương tác với "none"
    Thì tương tác thành công
