# language: vi
@cross-rule-per-spec @rule-obj-class
Tính năng: Class — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Class và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Class hierarchy ảnh hưởng Rule Resolution
    Cho đã có class "Work-Loan" inherits "Work-"
    Và đã có rule cho "Work-" (parent)
    Khi resolve rule cho "Work-Loan"
    Thì Pattern Inheritance tìm thấy rule ở parent
