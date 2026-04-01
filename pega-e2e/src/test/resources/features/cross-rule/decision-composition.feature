# language: vi
@cross-rule @decision-integration
Tính năng: Decision Rules tích hợp với nhau và với Flow
  DecisionTable, DecisionTree, When Rule, MapValue, Strategy phối hợp.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: DecisionTable gọi trong Flow DecisionShape
    Cho đã có DecisionTable "RiskAssessment" với strategy FIRST_HIT:
      | creditScore | loanAmount | riskLevel |
      | >= 750      | <= 500000  | LOW       |
      | >= 650      | <= 200000  | MEDIUM    |
      | otherwise   |            | HIGH      |
    Và đã có Flow "RiskFlow" với DecisionShape sử dụng "RiskAssessment"
    Khi tôi start Flow "RiskFlow" với data creditScore=800, loanAmount=300000
    Thì DecisionTable evaluate trả về riskLevel "LOW"

  Tình huống: DecisionTree nested evaluation
    Cho đã có DecisionTree "LoanApproval" với structure:
      | node     | property     | operator | value   | result   |
      | root     | .CreditScore | >=       | 700     | branch   |
      | branch-1 | .LoanAmount  | <=       | 1000000 | APPROVED |
      | branch-2 | .LoanAmount  | >        | 1000000 | REVIEW   |
      | else     |              |          |         | REJECTED |
    Khi tôi evaluate DecisionTree "LoanApproval" với CreditScore=750, LoanAmount=500000
    Thì kết quả là "APPROVED"

  Tình huống: When Rule dùng trong Validation Rule
    Cho đã có When Rule "HasValidEmail" với condition ".Email matches '^[\\w.-]+@[\\w.-]+$'"
    Và đã có Validation Rule "ValidateContact" sử dụng When Rule "HasValidEmail"
    Khi tôi validate data với ".Email" = "invalid-email"
    Thì validation thất bại với message chứa "email"

  Tình huống: MapValue lookup trong Activity
    Cho đã có MapValue "CountryCodeMap" với mappings:
      | input   | output |
      | Vietnam | VN     |
      | Japan   | JP     |
      | USA     | US     |
    Và đã có Activity "ResolveCountry" sử dụng MapValue "CountryCodeMap"
    Khi tôi execute Activity "ResolveCountry" với ".Country" = "Vietnam"
    Thì property ".CountryCode" có giá trị "VN"

  Tình huống: Strategy sử dụng DecisionTable cho scoring
    Cho đã có DecisionTable "PropensityScore" cho scoring
    Và đã có Strategy "NextBestOffer" với components:
      | type       | config                    |
      | DataImport | dataPage=D_AvailableOffers |
      | Score      | decisionTable=PropensityScore |
      | Prioritize | sortBy=score DESC, topN=3  |
    Khi tôi evaluate Strategy "NextBestOffer"
    Thì kết quả trả về top 3 offers sorted by score

  Tình huống: Declare Expression dùng kết quả DecisionTable
    Cho đã có DecisionTable "InterestRateTable" trả về interestRate dựa trên creditScore
    Và đã có Declare Expression "MonthlyPayment" cho class "Work-Loan":
      | expression | .LoanAmount * .InterestRate / 12 |
      | dependsOn  | .LoanAmount, .InterestRate       |
    Khi creditScore thay đổi → InterestRateTable evaluate → InterestRate cập nhật
    Thì MonthlyPayment tự động tính lại
