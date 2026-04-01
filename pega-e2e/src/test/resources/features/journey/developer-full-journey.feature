# language: vi
@api @journey
Tính năng: Developer Full Journey — Tạo ứng dụng từ đầu đến chạy được
  Là một developer trên BPM Platform
  Tôi muốn tạo ứng dụng hoàn chỉnh qua API
  Để verify developer workflow end-to-end

  # ═══ FULL JOURNEY: Class Hierarchy → Rules → CaseType → Run Case ═══

  Tình huống: Developer tạo class hierarchy rồi tạo rules rồi tạo case type rồi chạy case
    # Step 1: Tạo Class Hierarchy
    Khi tôi gọi API tạo class "Work-MyApp" với type CONCRETE inherits từ "@baseclass"
    Thì response trả về status 201
    Khi tôi gọi API tạo class "Work-MyApp-Order" inherits từ "Work-MyApp"
    Thì response trả về status 201

    # Step 2: Verify hierarchy
    Khi tôi gọi API lấy class hierarchy
    Thì hierarchy chứa "Work-MyApp-Order" → "Work-MyApp" → "@baseclass"

    # Step 3: Tạo Rules cho class
    Khi tôi tạo CaseType rule cho class "Work-MyApp-Order" với 2 stages
    Và tôi tạo Flow rule "ProcessOrder" với Start → Assignment → End
    Và tôi tạo Decision Table "ValidateOrder" với 2 rows
    Và tôi tạo Section rule "OrderForm" với 3 fields
    Thì tất cả rules có status AVAILABLE

    # Step 4: Tạo và xử lý Case
    Khi tôi tạo case mới với caseType "Work-MyApp-Order"
    Và tôi start flow "ProcessOrder"
    Và tôi complete assignment
    Thì case được resolve thành công

    # Step 5: Rule Resolution tìm đúng rule
    Khi tôi gọi API resolve rule "ProcessOrder" cho class "Work-MyApp-Order"
    Thì kết quả trả về đúng rule

  # ═══ CLASS HIERARCHY VERIFICATION ═══

  Tình huống: Class hierarchy Work-DevTest-Sub inherits Work-DevTest inherits @baseclass
    Khi tôi gọi API tạo class "Work-DevTest" với type CONCRETE inherits từ "@baseclass"
    Và tôi gọi API tạo class "Work-DevTest-Sub" inherits từ "Work-DevTest"
    Khi tôi gọi API lấy class hierarchy
    Thì hierarchy chứa "Work-DevTest-Sub" → "Work-DevTest" → "@baseclass"

  # ═══ RULE RESOLUTION: Pattern Inheritance ═══

  Tình huống: Rule Resolution tìm rule theo Pattern Inheritance
    Cho đã có rule "pyDefault" cho class "Work-Loan"
    Và không có rule "pyDefault" cho class "Work-Loan-PersonalLoan"
    Khi tôi gọi API resolve rule "pyDefault" cho class "Work-Loan-PersonalLoan"
    Thì kết quả trả về rule từ class "Work-Loan"

  # ═══ RULE RESOLUTION: Ruleset Priority ═══

  Tình huống: Rule Resolution ưu tiên Application Ruleset hơn Framework Ruleset
    Cho đã có rule "SharedRule" trong Application Ruleset "MyApp"
    Và đã có rule "SharedRule" trong Framework Ruleset "PegaFW"
    Khi tôi gọi API resolve rule "SharedRule"
    Thì kết quả trả về rule từ Ruleset "MyApp"

  # ═══ FLOW VALIDATION ═══

  Tình huống: Flow không có Start shape bị reject
    Khi tôi gọi API tạo flow rule chỉ có EndShape
    Thì response trả về status 400

  Tình huống: Flow có shape cô lập bị reject
    Khi tôi gọi API tạo flow rule có shape không kết nối với bất kỳ connector nào
    Thì response trả về status 400

  # ═══ DECISION TABLE & WHEN RULE EVALUATION ═══

  Tình huống: When Rule evaluate trả về true khi tất cả conditions thỏa mãn
    Cho đã có When Rule "IsEligible" với logic "A AND B"
    Khi tôi gọi API evaluate When Rule "IsEligible" với A=true và B=true
    Thì kết quả boolean là true

  Tình huống: When Rule evaluate trả về false khi một condition không thỏa mãn
    Cho đã có When Rule "IsEligible" với logic "A AND B"
    Khi tôi gọi API evaluate When Rule "IsEligible" với A=true và B=false
    Thì kết quả boolean là false

  # ═══ RULE CRUD: Version Management ═══

  Tình huống: Update rule tạo version mới và giữ version cũ
    Cho đã có rule "TestActivity" version "1"
    Khi tôi gọi API update rule với content mới
    Thì response trả về version mới
    Và version cũ "1" vẫn tồn tại trong hệ thống

  Tình huống: Tạo rule với ruleType rỗng bị reject
    Khi tôi gọi API tạo rule với ruleType rỗng và name rỗng
    Thì response trả về status 400
