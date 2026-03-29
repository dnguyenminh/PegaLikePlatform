# language: vi
@api @decision
Tính năng: Decision Rules — ALL_HITS, WEIGHTED, Decision Tree
  Là một BPM Platform
  Tôi muốn evaluate decision rules với nhiều strategies
  Để hỗ trợ đầy đủ Pega Decision Engine

  # Decision Table — ALL_HITS strategy
  Tình huống: Decision Table ALL_HITS trả về tất cả rows match
    Cho hệ thống đã có Decision Table "EligibilityCheck" với strategy ALL_HITS
    Khi tôi evaluate với inputs creditScore = 800, loanAmount = 300000
    Thì kết quả chứa nhiều hơn 1 row
    Và tất cả rows đều match conditions

  Tình huống: Decision Table ALL_HITS trả về rỗng khi không match
    Cho hệ thống đã có Decision Table "EligibilityCheck" với strategy ALL_HITS
    Khi tôi evaluate với inputs không match bất kỳ row nào
    Thì kết quả là danh sách rỗng

  # Decision Table — WEIGHTED strategy
  Tình huống: Decision Table WEIGHTED trả về kết quả theo trọng số
    Cho hệ thống đã có Decision Table "PricingTier" với strategy WEIGHTED
    Khi tôi evaluate với inputs hợp lệ
    Thì kết quả trả về giá trị tính theo weighted average của matching rows

  # Decision Tree evaluation
  Tình huống: Decision Tree evaluate theo nhánh đúng
    Cho hệ thống đã có Decision Tree "LoanApproval" với:
      | property    | operator | value | result   |
      | creditScore | >=       | 700   | APPROVED |
      | creditScore | <        | 700   | REJECTED |
    Khi tôi evaluate Decision Tree "LoanApproval" với creditScore = 750
    Thì kết quả là "APPROVED"

  Tình huống: Decision Tree evaluate nhánh otherwise
    Cho hệ thống đã có Decision Tree "LoanApproval" với nhánh otherwise = "MANUAL_REVIEW"
    Khi tôi evaluate với giá trị không match bất kỳ nhánh nào
    Thì kết quả là "MANUAL_REVIEW"

  # When Rule — compound conditions
  Tình huống: When Rule evaluate AND trước OR (operator precedence)
    Cho hệ thống đã có When Rule "ComplexLogic" với logic "A OR B AND C"
    Khi tôi evaluate với A=false, B=true, C=true
    Thì kết quả boolean là true
    # Vì B AND C = true, rồi false OR true = true

  Tình huống: When Rule evaluate ngoặc đúng
    Cho hệ thống đã có When Rule "GroupedLogic" với logic "(A OR B) AND C"
    Khi tôi evaluate với A=true, B=false, C=false
    Thì kết quả boolean là false
    # Vì (true OR false) = true, rồi true AND false = false
