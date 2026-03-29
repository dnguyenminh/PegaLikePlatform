# language: vi
@api @core
Tính năng: Rule CRUD Operations
  Là một developer trên BPM Platform
  Tôi muốn tạo, đọc, cập nhật Rules
  Để quản lý business logic của hệ thống

  Tình huống: Tạo Rule mới thành công
    Khi tôi gửi POST request tới "/api/v1/rules" với payload:
      | ruleType          | name     | appliesTo |
      | Rule-Obj-Activity | E2ERule  | Work-Loan |
    Thì response status là 201
    Và response chứa field "id"

  # Property 1: Rule Schema Validation
  Tình huống: Tạo Rule với content không hợp lệ bị reject
    Khi tôi gửi POST request tới "/api/v1/rules" với invalid JSON content
    Thì response status là 400
    Và response chứa validation error details

  Tình huống: Lấy Rule theo ID
    Cho có rule "E2EGetRule" trong hệ thống
    Khi tôi gửi GET request tới "/api/v1/rules/{id}"
    Thì response status là 200
    Và response chứa rule name "E2EGetRule"

  # Property 2: Rule Version Immutability
  Tình huống: Update Rule tạo version mới giữ nguyên version cũ
    Cho có rule "E2EUpdateRule" version "01.01.01" trong hệ thống
    Khi tôi gửi PUT request cập nhật rule
    Thì response status là 200
    Và response chứa version mới khác "01.01.01"
    Và version cũ "01.01.01" vẫn tồn tại

  # Property 4: Rule Content Serialization Round-Trip
  Tình huống: Serialize rồi deserialize Rule content cho kết quả tương đương
    Cho tôi tạo rule với content JSON phức tạp
    Khi tôi lấy rule vừa tạo
    Thì content trả về tương đương content đã gửi

  # Property 29: Ruleset Write Blocking
  Tình huống: Tạo Rule trên Ruleset LOCKED bị reject
    Cho có Ruleset "LockedRS" với status "LOCKED"
    Khi tôi tạo rule trong Ruleset "LockedRS"
    Thì response status là 409

  Tình huống: Tạo Rule trên Ruleset AVAILABLE bị reject
    Cho có Ruleset "AvailableRS" với status "AVAILABLE"
    Khi tôi tạo rule trong Ruleset "AvailableRS"
    Thì response status là 409

  Tình huống: Lấy Rule không tồn tại trả về 404
    Khi tôi gửi GET request tới "/api/v1/rules/00000000-0000-0000-0000-000000000000"
    Thì response status là 404
