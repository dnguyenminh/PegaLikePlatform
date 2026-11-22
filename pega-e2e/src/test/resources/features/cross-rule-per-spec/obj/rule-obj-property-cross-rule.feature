# language: vi
@cross-rule-per-spec @rule-obj-property
Tính năng: Property — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Property và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Property change trigger Declare Expression
    Cho đã có Expression target ".Total" dependsOn ".Price"
    Khi ".Price" thay đổi
    Thì ".Total" auto-recalculate

  Tình huống: Property dùng trong Section field binding
    Cho đã có Property ".CustomerName" type TEXT
    Và đã có Section với field bind ".CustomerName"
    Khi render Section
    Thì field hiển thị giá trị property
