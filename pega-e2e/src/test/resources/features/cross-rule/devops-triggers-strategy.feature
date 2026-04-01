# language: vi
@cross-rule @devops-triggers-strategy
Tính năng: DevOps, Declare Triggers, Strategy, Navigation cross-rule interactions

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: DevOps — Ruleset lifecycle ảnh hưởng Rule Resolution
    Cho đã có Ruleset "GapDevOpsRS" version "01-01" status "AVAILABLE"
    Và đã có Rule "CalcRate" trong Ruleset "GapDevOpsRS:01-01"
    Khi Ruleset "GapDevOpsRS:01-01" chuyển sang LOCKED
    Thì không thể tạo rule mới trong Ruleset đó (409 Conflict)
    Và Rule "CalcRate" vẫn resolve được (AVAILABLE rules vẫn hoạt động)

  Tình huống: DevOps — Guardrail scan khi import RAP
    Cho đã có RAP package chứa rules với naming violations
    Khi tôi import RAP package
    Thì Guardrail phát hiện violations
    Và hiển thị danh sách warnings

  Tình huống: Declare Trigger fire Activity khi case save
    Cho đã có Activity "SyncToExternalDB" cho class "Work-Loan" với step Connect-SQL
    Và đã có Declare Trigger "OnLoanSave" cho class "Work-Loan" event SAVE timing AFTER action RunActivity "SyncToExternalDB"
    Khi tôi save case loại "Work-Loan"
    Thì Declare Trigger fire Activity "SyncToExternalDB"
    Và Activity gọi SQL Connector để sync data

  Tình huống: Declare Trigger fire DataTransform khi case save
    Cho đã có DataTransform "AuditStamp" cho class "Work-Loan" set ".LastModified" = now()
    Và đã có Declare Trigger "OnSaveAudit" cho class "Work-Loan" event SAVE timing BEFORE action RunDataTransform "AuditStamp"
    Khi tôi save case loại "Work-Loan"
    Thì DataTransform "AuditStamp" execute trước khi commit
    Và property ".LastModified" được cập nhật

  Tình huống: Strategy sử dụng Adaptive Model cho scoring
    Cho đã có Adaptive Model "ChurnPredictor" với predictors ".Tenure, .MonthlySpend, .Complaints"
    Và đã có Strategy "RetentionOffer" với Score component sử dụng Adaptive Model "ChurnPredictor"
    Khi tôi evaluate Strategy "RetentionOffer" cho customer
    Thì Adaptive Model tính propensity score
    Và Strategy rank offers theo score

  Tình huống: Navigation sử dụng When Rule cho visibility
    Cho đã có When Rule "IsManager" với condition ".Role == 'Manager'"
    Và đã có Navigation "ManagerDashboard" với condition "IsManager"
    Khi operator với role "Manager" xem sidebar
    Thì Navigation link "ManagerDashboard" hiển thị
    Khi operator với role "CaseWorker" xem sidebar
    Thì Navigation link "ManagerDashboard" ẩn

  Tình huống: Navigation mở CaseType
    Cho đã có Navigation "OpenLoanCase" với target CaseType "Work-Loan-PersonalLoan"
    Khi operator click Navigation "OpenLoanCase"
    Thì hệ thống mở form tạo case mới loại "Work-Loan-PersonalLoan"
