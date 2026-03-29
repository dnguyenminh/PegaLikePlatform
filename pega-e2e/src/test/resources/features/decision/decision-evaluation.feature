# language: vi
@api @decision
Tính năng: Decision Rules Evaluation
  Là một BPM Platform
  Tôi muốn evaluate các decision rules
  Để tự động hóa quyết định nghiệp vụ

  Bối cảnh:
    Cho hệ thống đã có Decision Table "RiskAssessment" với strategy FIRST_HIT

  # Property 5: Decision Table FIRST_HIT
  Tình huống: Decision Table FIRST_HIT trả về row đầu tiên match
    Khi tôi evaluate Decision Table "RiskAssessment" với inputs:
      | creditScore | loanAmount |
      | 750         | 400000     |
    Thì kết quả là "LOW"

  Tình huống: Decision Table không match trả về defaultReturn
    Khi tôi evaluate Decision Table "RiskAssessment" với inputs:
      | creditScore | loanAmount  |
      | -1          | -1          |
    Thì kết quả là "HIGH"

  # Property 6: When Rule Boolean Evaluation
  Tình huống: When Rule evaluate AND đúng Boolean
    Cho hệ thống đã có When Rule "IsEligible" với logic "A AND B"
    Khi tôi evaluate When Rule "IsEligible" với conditions:
      | A    | B    |
      | true | true |
    Thì kết quả boolean là true

  Tình huống: When Rule evaluate OR khi một điều kiện true
    Cho hệ thống đã có When Rule "HasException" với logic "A OR B"
    Khi tôi evaluate When Rule "HasException" với conditions:
      | A     | B    |
      | false | true |
    Thì kết quả boolean là true
