# language: vi
@cross-rule-per-spec @rule-connect-service
Tính năng: Service REST — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Service REST và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Inbound Service gọi "Activity handler"
    Cho đã có Activity "HandleRequest" cho class "Work-Loan"
    Và đã có Service REST expose endpoint gọi "HandleRequest"
    Khi external system gọi endpoint
    Thì Activity "HandleRequest" execute
