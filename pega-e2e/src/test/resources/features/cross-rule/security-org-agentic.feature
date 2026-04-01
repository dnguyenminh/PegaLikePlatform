# language: vi
@cross-rule @security-org-agentic
Tính năng: Security, Organization, Agentic cross-rule interactions

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Access Policy sử dụng When Rule cho ABAC condition
    Cho đã có When Rule "IsSensitiveData" với condition ".DataClassification == 'CONFIDENTIAL'"
    Và đã có Access Policy "ProtectConfidential" sử dụng When Rule "IsSensitiveData" với masking "ALL_ASTERISKS"
    Khi operator truy cập property có DataClassification "CONFIDENTIAL"
    Thì property value bị mask thành "****"

  Tình huống: Access Role với Privilege grants
    Cho đã có Access Role "CaseWorker" với privileges:
      | privilege    | scope |
      | CanViewCase  | OWN   |
      | CanEditCase  | OWN   |
      | CanApprove   | NONE  |
    Khi operator với role "CaseWorker" cố approve case
    Thì request bị reject vì privilege "CanApprove" = NONE

  Tình huống: Organization → Access Group → Operator → Ruleset stack
    Cho đã có Organization "FeCredit" với unit "Lending"
    Và đã có Application "LoanApp" với rulesets "LoanApp:01-01, LoanApp-Int:01-01"
    Và đã có Access Group "LoanWorkers" với application "LoanApp" và portal "OPERATOR"
    Khi operator thuộc Access Group "LoanWorkers" login
    Thì ruleset stack chứa "LoanApp:01-01" và "LoanApp-Int:01-01"
    Và default portal là "OPERATOR"

  Tình huống: Agentic Copilot gọi Activity và DataPage làm tools
    Cho đã có Activity "SummarizeCase" cho class "Work-Loan"
    Và đã có DataPage "D_CaseHistory" sourced từ Report "CaseAuditLog"
    Và đã có Agent "CaseSummarizer" với tools:
      | toolName     | toolType    | reference       |
      | GetHistory   | DATA_PAGE   | D_CaseHistory   |
      | Summarize    | ACTIVITY    | SummarizeCase   |
    Khi agent "CaseSummarizer" xử lý case
    Thì agent gọi DataPage "D_CaseHistory" để load context
    Và agent gọi Activity "SummarizeCase" để xử lý

  Tình huống: Agentic Blueprint sinh CaseType từ mô tả
    Khi tôi gọi GenAI Blueprint với description "Quy trình duyệt khoản vay cá nhân"
    Thì Blueprint sinh CaseType với stages và data model
    Và CaseType có thể convert thành rule thực tế

  Tình huống: Assignment routing với Router types
    Cho đã có Router "SkillBasedLoan" loại SkillBased với skills "LoanProcessing:3, CreditAnalysis:2"
    Và đã có Flow với AssignmentShape sử dụng Router "SkillBasedLoan"
    Khi assignment được tạo
    Thì Router phân công cho operator có matching skills

  Tình huống: SLA sử dụng Service Calendar cho business hours
    Cho đã có Service Calendar "VNBusinessHours" với working days MON-FRI, 08:00-17:00
    Và đã có SLA "BusinessSLA" với goal 8 BUSINESS_HOURS và calendar "VNBusinessHours"
    Khi SLA được attach vào assignment lúc 16:00 thứ Sáu
    Thì goal_at tính = 16:00 thứ Hai tuần sau (skip weekend)
