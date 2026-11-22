# language: vi
@cross-rule-per-spec @rule-declare-constraint
Tính năng: Declare Constraint — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Declare Constraint và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Constraint validate bằng When Rule
    Cho đã có When Rule "IsAdult" condition ".Age >= 18"
    Và đã có Constraint "AgeCheck" sử dụng "IsAdult"
    Khi set ".Age"=15
    Thì constraint violation phát hiện
