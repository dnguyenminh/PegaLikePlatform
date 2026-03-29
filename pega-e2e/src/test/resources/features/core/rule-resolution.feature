# language: vi
@api @core
Tính năng: Rule Resolution Engine
  Là một BPM Platform
  Tôi muốn resolve rules theo Situational Layer Cake
  Để tìm rule phù hợp nhất cho context hiện tại

  # Property 10: Pattern Inheritance Chain Correctness
  Tình huống: Pattern Inheritance strip segments đúng
    Cho có rule "pyDefault" cho class "Work-Loan"
    Và không có rule "pyDefault" cho class "Work-Loan-PersonalLoan"
    Khi tôi resolve rule "pyDefault" cho class "Work-Loan-PersonalLoan"
    Thì kết quả trả về rule "pyDefault" cho class "Work-Loan"

  # Property 11: Rule Resolution Shadowing
  Tình huống: Rule ở class con shadow rule ở class cha
    Cho có rule "pyDefault" cho class "Work-Loan" với content "parent"
    Và có rule "pyDefault" cho class "Work-Loan-PersonalLoan" với content "child"
    Khi tôi resolve rule "pyDefault" cho class "Work-Loan-PersonalLoan"
    Thì kết quả trả về rule với content "child"

  # Property 12: Rule Resolution Version Selection
  Tình huống: Chọn version cao nhất AVAILABLE
    Cho có rule "TestRule" version "01.01.01" status AVAILABLE
    Và có rule "TestRule" version "01.01.02" status AVAILABLE
    Khi tôi resolve rule "TestRule"
    Thì kết quả trả về version "01.01.02"

  # Property 13: Directed Inheritance Fallback
  Tình huống: Directed Inheritance khi Pattern không tìm thấy
    Cho class "Custom-Widget" có directedInheritance "Work-Loan"
    Và có rule "pyDefault" cho class "Work-Loan"
    Và không có rule "pyDefault" cho class "Custom-Widget" hoặc "Custom"
    Khi tôi resolve rule "pyDefault" cho class "Custom-Widget"
    Thì kết quả trả về rule "pyDefault" cho class "Work-Loan"

  # Property 14: Ruleset Priority
  Tình huống: Application Ruleset ưu tiên hơn Framework
    Cho có rule "SharedRule" trong Application Ruleset "LoanApp"
    Và có rule "SharedRule" trong Framework Ruleset "PegaFW"
    Khi tôi resolve rule "SharedRule"
    Thì kết quả trả về rule từ Ruleset "LoanApp"

  Tình huống: Resolve rule không tồn tại trả về 404
    Khi tôi resolve rule "NonExistentRule" cho class "Work-Loan"
    Thì response status là 404

  Tình huống: Cache hoạt động cho resolve lặp lại
    Cho có rule "CachedRule" cho class "Work-Loan"
    Khi tôi resolve rule "CachedRule" 2 lần liên tiếp
    Thì cả 2 lần trả về cùng kết quả
