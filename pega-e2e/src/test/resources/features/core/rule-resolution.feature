# language: vi
@api @core
Tính năng: Rule Resolution Engine
  Là một BPM Platform
  Tôi muốn resolve rules theo Situational Layer Cake
  Để tìm rule phù hợp nhất cho context hiện tại

  # Exact match on className
  Tình huống: Exact match — rule tồn tại đúng class được trả về
    Cho có rule "ExactRule" cho class "Work-Loan" với status AVAILABLE
    Khi tôi resolve rule "ExactRule" cho class "Work-Loan"
    Thì response status là 200
    Và response body chứa appliesTo "Work-Loan"

  # Property 10: Pattern Inheritance A-B-C → A-B → A → @baseclass
  Tình huống: Pattern Inheritance strip segments đúng
    Cho có rule "pyDefault" cho class "Work-Loan"
    Và không có rule "pyDefault" cho class "Work-Loan-PersonalLoan"
    Khi tôi resolve rule "pyDefault" cho class "Work-Loan-PersonalLoan"
    Thì kết quả trả về rule "pyDefault" cho class "Work-Loan"

  Tình huống: Pattern Inheritance fallback đến @baseclass
    Cho có rule "BaseOnly" cho class "@baseclass" với status AVAILABLE
    Và không có rule "BaseOnly" cho class "Work-Loan" hoặc "Work"
    Khi tôi resolve rule "BaseOnly" cho class "Work-Loan-PersonalLoan"
    Thì response status là 200

  # Property 10 (cont): 3-segment strip A-B-C → A-B → A
  Tình huống: Pattern Inheritance 3 segments — strip từ phải sang trái
    Cho có rule "InheritTest" cho class "Work" với status AVAILABLE
    Và không có rule "InheritTest" cho class "Work-Loan" hoặc "Work-Loan-PersonalLoan"
    Khi tôi resolve rule "InheritTest" cho class "Work-Loan-PersonalLoan"
    Thì response status là 200
    Và response body chứa appliesTo "Work"

  # Property 13: Directed Inheritance fallback
  Tình huống: Directed Inheritance khi Pattern không tìm thấy
    Cho class "Custom-Widget" có directedInheritance "Work-Loan"
    Và có rule "pyDefault" cho class "Work-Loan"
    Và không có rule "pyDefault" cho class "Custom-Widget" hoặc "Custom"
    Khi tôi resolve rule "pyDefault" cho class "Custom-Widget"
    Thì kết quả trả về rule "pyDefault" cho class "Work-Loan"

  # Property 11: Shadowing — child class rule overrides parent
  Tình huống: Rule ở class con shadow rule ở class cha
    Cho có rule "pyDefault" cho class "Work-Loan" với content "parent"
    Và có rule "pyDefault" cho class "Work-Loan-PersonalLoan" với content "child"
    Khi tôi resolve rule "pyDefault" cho class "Work-Loan-PersonalLoan"
    Thì kết quả trả về rule với content "child"

  # Property 11 (cont): shadowing does not affect parent resolution
  Tình huống: Shadowing không ảnh hưởng resolve ở class cha
    Cho có rule "ShadowTest" cho class "Work-Loan" với content "parent-val"
    Và có rule "ShadowTest" cho class "Work-Loan-PersonalLoan" với content "child-val"
    Khi tôi resolve rule "ShadowTest" cho class "Work-Loan"
    Thì response status là 200
    Và response body chứa appliesTo "Work-Loan"

  # Property 12: Version selection — highest AVAILABLE/CHECKED_IN
  Tình huống: Chọn version cao nhất AVAILABLE
    Cho có rule "TestRule" version "01.01.01" status AVAILABLE
    Và có rule "TestRule" version "01.01.02" status AVAILABLE
    Khi tôi resolve rule "TestRule"
    Thì kết quả trả về version "01.01.02"

  Tình huống: Bỏ qua version DRAFT khi resolve
    Cho có rule "DraftTest" version "01.01.01" status AVAILABLE
    Và có rule "DraftTest" version "02.01.01" status DRAFT
    Khi tôi resolve rule theo tên "DraftTest" cho class "Work-Loan"
    Thì response status là 200
    Và response body chứa rulesetVersion chứa "01"

  # Property 12 (cont): DEPRECATED version also skipped
  Tình huống: Bỏ qua version DEPRECATED khi resolve
    Cho có rule "DeprecTest" version "01.01.01" status AVAILABLE
    Và có rule "DeprecTest" version "02.01.01" status DEPRECATED
    Khi tôi resolve rule theo tên "DeprecTest" cho class "Work-Loan"
    Thì response status là 200
    Và response body chứa rulesetVersion chứa "01"

  # Property 14: Ruleset priority — Application > Framework
  Tình huống: Application Ruleset ưu tiên hơn Framework
    Cho có rule "SharedRule" trong Application Ruleset "LoanApp"
    Và có rule "SharedRule" trong Framework Ruleset "PegaFW"
    Khi tôi resolve rule "SharedRule"
    Thì kết quả trả về rule từ Ruleset "LoanApp"

  # Property 14 (cont): only Application ruleset when no Framework
  Tình huống: Resolve rule chỉ có trong Application Ruleset
    Cho có rule "AppOnly" trong Application Ruleset "LoanApp"
    Khi tôi resolve rule "AppOnly"
    Thì response status là 200

  Tình huống: Resolve rule không tồn tại trả về 404
    Khi tôi resolve rule "NonExistentRule" cho class "Work-Loan"
    Thì response status là 404

  Tình huống: Cache hoạt động cho resolve lặp lại
    Cho có rule "CachedRule" cho class "Work-Loan"
    Khi tôi resolve rule "CachedRule" 2 lần liên tiếp
    Thì cả 2 lần trả về cùng kết quả
