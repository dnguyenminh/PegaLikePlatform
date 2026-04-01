# language: vi
@cross-rule @circumstance-concurrency
Tính năng: Circumstance Rule Resolution và Concurrency patterns

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Circumstanced Activity — resolve theo property context
    Cho đã có Activity "CalcFee" base version cho class "Work-Loan"
    Và đã có Activity "CalcFee" circumstanced bởi ".LoanType=Mortgage" với logic khác
    Khi tôi execute Activity "CalcFee" với context ".LoanType=Mortgage"
    Thì hệ thống resolve circumstanced version (không phải base)

  Tình huống: Circumstanced DecisionTable — per region
    Cho đã có DecisionTable "InterestRate" base version
    Và đã có DecisionTable "InterestRate" circumstanced bởi ".Region=VN"
    Khi tôi evaluate DecisionTable "InterestRate" với context ".Region=VN"
    Thì hệ thống resolve VN-specific table

  Tình huống: Rule Resolution — Application Ruleset override Framework
    Cho đã có Rule "pyDefault" trong Framework Ruleset "PegaFW"
    Và đã có Rule "pyDefault" trong Application Ruleset "LoanApp" (override)
    Khi Rule Resolution tìm "pyDefault"
    Thì trả về version từ Application Ruleset (priority cao hơn)

  Tình huống: Parallel Flow branches accessing same DataPage
    Cho đã có DataPage "D_SharedConfig" scope NODE
    Và đã có Flow "ParallelFlow" với ForkShape tạo 2 nhánh song song
    Và cả 2 nhánh đều load DataPage "D_SharedConfig"
    Khi tôi start Flow "ParallelFlow"
    Thì cả 2 nhánh đều nhận data từ cùng cached DataPage
    Và không có race condition

  Tình huống: Multiple SLA instances — Case + Stage + Assignment level
    Cho đã có SLA "CaseSLA" attached ở Case level (goal 48h)
    Và đã có SLA "StageSLA" attached ở Stage level (goal 24h)
    Và đã có SLA "AssignmentSLA" attached ở Assignment level (goal 4h)
    Khi case đang xử lý
    Thì 3 SLA instances đồng thời active
    Và AssignmentSLA escalate trước (4h)
    Và StageSLA escalate sau (24h)
    Và CaseSLA escalate cuối (48h)
