# language: vi
@api @core
Tính năng: Circumstance Rules Resolution
  Là một BPM Platform
  Tôi muốn resolve rules theo Circumstance context
  Để specialize behavior mà không cần viết logic rẽ nhánh

  # Pega KB doc #2449: Circumstance Rules honored only in same Ruleset as matched base rule
  # Pega KB doc #2223: Circumstance by Property, Date, Template

  Tình huống: Property Circumstance override base rule
    Cho có base rule "CalculateInterest" cho class "Work-Loan"
    Và có circumstanced rule "CalculateInterest" cho class "Work-Loan" với circumstance Property ".LoanType" = "Mortgage"
    Khi tôi resolve rule "CalculateInterest" với context LoanType = "Mortgage"
    Thì kết quả trả về circumstanced rule (không phải base)

  Tình huống: Base rule trả về khi circumstance không match
    Cho có base rule "CalculateInterest" cho class "Work-Loan"
    Và có circumstanced rule "CalculateInterest" với circumstance Property ".LoanType" = "Mortgage"
    Khi tôi resolve rule "CalculateInterest" với context LoanType = "Personal"
    Thì kết quả trả về base rule

  Tình huống: Date Circumstance active trong khoảng thời gian
    Cho có base rule "PromotionRate" cho class "Work-Loan"
    Và có circumstanced rule "PromotionRate" với Date Circumstance từ "2026-01-01" đến "2026-12-31"
    Khi tôi resolve rule "PromotionRate" với ngày hiện tại trong khoảng
    Thì kết quả trả về circumstanced rule

  Tình huống: Circumstance priority — Template > Property > Date
    Cho có base rule "FeeCalc" cho class "Work-Loan"
    Và có Property circumstanced rule "FeeCalc" (priority 2)
    Và có Template circumstanced rule "FeeCalc" (priority 3)
    Khi cả hai circumstance đều match
    Thì kết quả trả về Template circumstanced rule (priority cao hơn)

  # Pega KB doc #2449: Circumstance Rules outside matched Ruleset are discarded
  Tình huống: Circumstance chỉ honored trong cùng Ruleset với base rule
    Cho có base rule "MyRule" trong Ruleset "AppRS:01.01"
    Và có circumstanced rule "MyRule" trong Ruleset "OtherRS:01.01"
    Khi tôi resolve rule "MyRule"
    Thì circumstanced rule từ "OtherRS" bị bỏ qua
