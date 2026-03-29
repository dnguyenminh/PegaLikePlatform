# language: vi
@journey @api
Tính năng: Hành trình Developer tạo ứng dụng trên Dev Studio
  Mô phỏng cách một Pega Developer/Architect xây dựng ứng dụng:
  - Tạo Class hierarchy cho data model
  - Tạo Case Type với stages/processes
  - Tạo Flow với shapes và connectors
  - Tạo Decision Table cho business rules
  - Rule Resolution tìm đúng rule theo context

  # === PHẦN 1: DATA MODEL - CLASS HIERARCHY ===

  Tình huống: Developer tạo class hierarchy cho ứng dụng Loan
    Khi tôi gọi API tạo class "Work-Loan" với type CONCRETE inherits từ "@baseclass"
    Thì response trả về status 201
    Khi tôi gọi API tạo class "Work-Loan-PersonalLoan" inherits từ "Work-Loan"
    Thì response trả về status 201
    Khi tôi gọi API lấy class hierarchy
    Thì hierarchy chứa "Work-Loan-PersonalLoan" → "Work-Loan" → "@baseclass"

  Tình huống: Circular inheritance bị phát hiện và reject
    Cho đã có class "Work-Test-A" inherits từ "Work-Test-B"
    Khi tôi gọi API cập nhật class "Work-Test-B" inherits từ "Work-Test-A"
    Thì response trả về status 400

  # === PHẦN 2: RULE CRUD VÀ VERSIONING ===

  Tình huống: Developer tạo rule mới với schema validation
    Khi tôi gọi API tạo rule:
      | ruleType          | name           | appliesTo  |
      | Rule-Obj-Activity | CollectInfo    | Work-Loan  |
    Thì response trả về status 201
    Và rule có version "01.01.01"
    Và rule có status "DRAFT"

  Tình huống: Update rule tạo version mới giữ nguyên version cũ
    Cho đã có rule "UpdateTest" version "01.01.01"
    Khi tôi gọi API update rule với content mới
    Thì response trả về version mới
    Và version cũ "01.01.01" vẫn tồn tại trong hệ thống

  Tình huống: Tạo rule với content không hợp lệ bị reject
    Khi tôi gọi API tạo rule với ruleType rỗng và name rỗng
    Thì response trả về status 400

  Tình huống: Không thể tạo rule trên Ruleset đã LOCKED
    Cho đã có Ruleset "LockedRS" với status LOCKED
    Khi tôi gọi API tạo rule trong Ruleset "LockedRS"
    Thì response trả về status 409

  # === PHẦN 3: RULE RESOLUTION - SITUATIONAL LAYER CAKE ===

  Tình huống: Rule Resolution tìm rule theo Pattern Inheritance
    Cho đã có rule "pyDefault" cho class "Work-Loan"
    Và không có rule "pyDefault" cho class "Work-Loan-PersonalLoan"
    Khi tôi gọi API resolve rule "pyDefault" cho class "Work-Loan-PersonalLoan"
    Thì kết quả trả về rule từ class "Work-Loan"

  Tình huống: Rule ở class con shadow rule ở class cha
    Cho đã có rule "pyDefault" cho class "Work-Loan" với content "parent-version"
    Và đã có rule "pyDefault" cho class "Work-Loan-PersonalLoan" với content "child-version"
    Khi tôi gọi API resolve rule "pyDefault" cho class "Work-Loan-PersonalLoan"
    Thì kết quả trả về rule với content chứa "child-version"

  Tình huống: Application Ruleset ưu tiên hơn Framework Ruleset
    Cho đã có rule "SharedRule" trong Application Ruleset "LoanApp"
    Và đã có rule "SharedRule" trong Framework Ruleset "PegaFW"
    Khi tôi gọi API resolve rule "SharedRule"
    Thì kết quả trả về rule từ Ruleset "LoanApp"

  # === PHẦN 4: FLOW DEFINITION ===

  Tình huống: Developer tạo Flow với Start-Assignment-Decision-End
    Khi tôi gọi API tạo flow rule với:
      | shape    | type       | config                    |
      | start1   | START      |                           |
      | assign1  | ASSIGNMENT | flowAction:CollectInfo    |
      | decide1  | DECISION   | whenRule:IsApproved       |
      | end1     | END        | status:Resolved-Completed |
      | end2     | END        | status:Resolved-Rejected  |
    Và connectors:
      | from    | to      | label |
      | start1  | assign1 |       |
      | assign1 | decide1 |       |
      | decide1 | end1    | Yes   |
      | decide1 | end2    | No    |
    Thì response trả về status 201

  Tình huống: Flow không có Start shape bị reject
    Khi tôi gọi API tạo flow rule chỉ có EndShape
    Thì response trả về status 400

  Tình huống: Flow có shape cô lập bị reject
    Khi tôi gọi API tạo flow rule có shape không kết nối với bất kỳ connector nào
    Thì response trả về status 400

  # === PHẦN 5: DECISION TABLE ===

  Tình huống: Developer tạo Decision Table cho đánh giá rủi ro
    Khi tôi gọi API tạo Decision Table rule:
      | name           | strategy  | defaultReturn |
      | RiskAssessment | FIRST_HIT | HIGH          |
    Và các rows:
      | creditScore | loanAmount | result |
      | >=750       | <=500000   | LOW    |
      | >=650       | <=200000   | MEDIUM |
    Thì response trả về status 201

  Tình huống: When Rule evaluate đúng logic Boolean
    Cho đã có When Rule "IsEligible" với logic "A AND B"
    Khi tôi gọi API evaluate When Rule "IsEligible" với A=true và B=true
    Thì kết quả boolean là true
    Khi tôi gọi API evaluate When Rule "IsEligible" với A=true và B=false
    Thì kết quả boolean là false
