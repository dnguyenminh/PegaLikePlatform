# language: vi
@cross-rule @declarative-integration
Tính năng: Declarative Rules tích hợp với Activity, DataTransform, Expression
  Declare rules tự động fire khi dữ liệu thay đổi.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Declare Expression tính toán tự động khi property thay đổi
    Cho đã có Declare Expression "TotalAmount" cho class "Work-Loan":
      | targetProperty | .TotalAmount                    |
      | expression     | .LoanAmount * (1 + .InterestRate) |
      | dependsOn      | .LoanAmount, .InterestRate      |
    Khi tôi set property ".LoanAmount" = 1000000 và ".InterestRate" = 0.05
    Thì property ".TotalAmount" tự động tính = 1050000

  Tình huống: Declare Trigger fire Activity khi save
    Cho đã có Activity "AuditLog" cho class "Work-Loan" với steps:
      | stepNumber | method       | target            |
      | 1          | Property-Set | .AuditLogged=true |
    Và đã có Declare Trigger "OnSaveLoan" cho class "Work-Loan":
      | event   | SAVE                |
      | timing  | AFTER               |
      | action  | RunActivity=AuditLog |
    Khi tôi save case instance của class "Work-Loan"
    Thì Activity "AuditLog" đã được trigger
    Và property ".AuditLogged" có giá trị "true"

  Tình huống: Declare OnChange trigger DataTransform khi property thay đổi
    Cho đã có DataTransform "RecalculateRisk" cho class "Work-Loan" với actions:
      | type | target      | source |
      | SET  | .RiskLevel  | HIGH   |
    Và đã có Declare OnChange cho class "Work-Loan":
      | watchedProperty | .LoanAmount                        |
      | action          | RunDataTransform=RecalculateRisk   |
    Khi tôi thay đổi property ".LoanAmount" từ 100000 sang 5000000
    Thì DataTransform "RecalculateRisk" đã được execute
    Và property ".RiskLevel" có giá trị "HIGH"

  Tình huống: Declare Index tạo searchable index cho JSONB property
    Cho đã có Declare Index "CustomerEmailIdx" cho class "Work-Loan":
      | property  | .Customer.Email |
      | indexType | EXACT           |
    Khi tôi save case với ".Customer.Email" = "test@example.com"
    Thì index entry được tạo cho "test@example.com"
    Và tôi có thể search case bằng email "test@example.com"

  Tình huống: Declare Constraint validate bằng When Rule
    Cho đã có When Rule "IsValidAge" cho class "Work-Loan" với condition ".Customer.Age >= 18"
    Và đã có Declare Constraint "AgeCheck" cho class "Work-Loan":
      | targetProperty | .Customer.Age |
      | condition      | IsValidAge    |
      | errorMessage   | Khách hàng phải từ 18 tuổi trở lên |
    Khi tôi set property ".Customer.Age" = 15
    Thì constraint violation được phát hiện với message "Khách hàng phải từ 18 tuổi trở lên"
