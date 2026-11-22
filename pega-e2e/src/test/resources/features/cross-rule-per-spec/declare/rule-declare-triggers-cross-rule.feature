# language: vi
@cross-rule-per-spec @rule-declare-triggers
Tính năng: Declare Triggers — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Declare Triggers và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Trigger fire Activity khi save
    Cho đã có Activity "AuditLog" cho class "Work-Loan"
    Và đã có Trigger "OnSave" fire Activity "AuditLog" timing AFTER
    Khi save case
    Thì Activity "AuditLog" được trigger

  Tình huống: OnChange fire DataTransform khi property thay đổi
    Cho đã có DataTransform "Recalc" cho class "Work-Loan"
    Và đã có OnChange watching ".Amount" action RunDataTransform "Recalc"
    Khi ".Amount" thay đổi
    Thì DataTransform "Recalc" execute
