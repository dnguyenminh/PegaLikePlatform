# language: vi
@cross-rule-per-spec @rule-declare-expression
Tính năng: Declare Expression — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Declare Expression và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Expression auto-compute khi property thay đổi
    Cho đã có Expression "TotalAmount" = ".Price * .Quantity"
    Khi set ".Price"=100 và ".Quantity"=5
    Thì ".TotalAmount" tự động = 500
