# language: vi
@api @decision
Tính năng: Decision Rules Evaluation
  Là một BPM Platform
  Tôi muốn evaluate các decision rules
  Để tự động hóa quyết định nghiệp vụ

  Bối cảnh:
    Cho hệ thống đã có Decision Table "RiskAssessment" với strategy FIRST_HIT

  # Property 5: Decision Table FIRST_HIT — trả về row đầu tiên match
  Tình huống: Decision Table FIRST_HIT trả về row đầu tiên match
    Khi tôi evaluate Decision Table "RiskAssessment" với inputs:
      | creditScore | loanAmount |
      | 750         | 400000     |
    Thì kết quả là "LOW"

  Tình huống: Decision Table FIRST_HIT trả về MEDIUM cho creditScore 650
    Khi tôi evaluate Decision Table "RiskAssessment" với inputs:
      | creditScore | loanAmount |
      | 650         | 100000     |
    Thì kết quả là "MEDIUM"

  # Property 5: Decision Table — không match → defaultReturn
  Tình huống: Decision Table không match trả về defaultReturn HIGH
    Khi tôi evaluate Decision Table "RiskAssessment" với inputs:
      | creditScore | loanAmount  |
      | -1          | -1          |
    Thì kết quả là "HIGH"

  # QA-2: Decision Table FIRST_HIT — boundary creditScore 700
  Tình huống: Decision Table FIRST_HIT boundary creditScore 700
    Khi tôi evaluate Decision Table "RiskAssessment" với inputs:
      | creditScore | loanAmount |
      | 700         | 200000     |
    Thì kết quả là "LOW" hoặc "MEDIUM"

  # Property 6: When Rule Boolean Evaluation — A AND B
  Tình huống: When Rule evaluate AND đúng Boolean khi cả hai true
    Cho hệ thống đã có When Rule "IsEligible" với logic "A AND B"
    Khi tôi evaluate When Rule "IsEligible" với conditions:
      | A    | B    |
      | true | true |
    Thì kết quả boolean là true

  Tình huống: When Rule evaluate AND trả về false khi một điều kiện false
    Cho hệ thống đã có When Rule "IsEligible" với logic "A AND B"
    Khi tôi evaluate When Rule "IsEligible" với conditions:
      | A    | B     |
      | true | false |
    Thì kết quả boolean là false

  # Property 6: When Rule — OR logic
  Tình huống: When Rule evaluate OR khi một điều kiện true
    Cho hệ thống đã có When Rule "HasException" với logic "A OR B"
    Khi tôi evaluate When Rule "HasException" với conditions:
      | A     | B    |
      | false | true |
    Thì kết quả boolean là true

  # Property 6: When Rule — compound A AND B OR C
  Tình huống: When Rule evaluate compound logic A OR B AND C
    Cho hệ thống đã có When Rule "ComplexLogic" với logic "A OR B AND C"
    Khi tôi evaluate với A=false, B=true, C=true
    Thì kết quả boolean là true

  # QA-2: When Rule — cả hai false → AND trả về false
  Tình huống: When Rule evaluate AND cả hai false trả về false
    Cho hệ thống đã có When Rule "IsEligible" với logic "A AND B"
    Khi tôi evaluate When Rule "IsEligible" với conditions:
      | A     | B     |
      | false | false |
    Thì kết quả boolean là false

  # QA-2: When Rule — OR cả hai false → false
  Tình huống: When Rule evaluate OR cả hai false trả về false
    Cho hệ thống đã có When Rule "HasException" với logic "A OR B"
    Khi tôi evaluate When Rule "HasException" với conditions:
      | A     | B     |
      | false | false |
    Thì kết quả boolean là false
