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

  # Property 1: Rule Schema Validation — invalid schema → 400
  Tình huống: Tạo Rule với schema không hợp lệ trả về 400
    Khi tôi gửi POST tạo rule với schema không hợp lệ:
      | ruleType | name | appliesTo | content                |
      |          |      |           | {"invalid": "no-type"} |
    Thì response status là 400
    Và response body chứa trường "message"

  # Property 1 (cont): missing required fields
  Tình huống: Tạo Rule với content không hợp lệ bị reject
    Khi tôi gửi POST request tới "/api/v1/rules" với invalid JSON content
    Thì response status là 400
    Và response chứa validation error details

  # Property 1 (cont): null ruleType and name → 400
  Tình huống: Tạo Rule với ruleType rỗng và name rỗng trả về 400
    Khi tôi gửi POST tạo rule với ruleType rỗng và name rỗng
    Thì response status là 400
    Và response body chứa trường "message"

  Tình huống: Lấy Rule theo ID
    Cho có rule "E2EGetRule" trong hệ thống
    Khi tôi gửi GET request tới "/api/v1/rules/{id}"
    Thì response status là 200
    Và response chứa rule name "E2EGetRule"

  # Property 2: Update creates new version, old version preserved
  Tình huống: Update Rule tạo version mới giữ nguyên version cũ
    Cho có rule "E2EUpdateRule" version "01.01.01" trong hệ thống
    Khi tôi gửi PUT request cập nhật rule
    Thì response status là 200
    Và response chứa version mới khác "01.01.01"
    Và version cũ "01.01.01" vẫn tồn tại

  Tình huống: Update Rule — GET version cũ vẫn trả về dữ liệu
    Cho tôi đã tạo rule "VersionPreserve" và ghi nhận version gốc
    Khi tôi update rule đó với content mới
    Thì version mới khác version gốc
    Và tôi GET rule bằng ID gốc vẫn trả về 200

  # Property 2 (cont): update increments version number
  Tình huống: Update Rule tăng version number
    Cho tôi đã tạo rule "VersionIncr" và ghi nhận version gốc
    Khi tôi update rule đó với content mới
    Thì response trả về version mới lớn hơn version gốc

  # Property 3: Version format MM.mm.pp round-trip
  Tình huống: Version format MM.mm.pp round-trip
    Khi tôi tạo rule với rulesetVersion "01.02.03"
    Thì response status là 201
    Và response body chứa version format "01.02"

  # Property 4: Rule Content Serialization Round-Trip
  Tình huống: Serialize rồi deserialize Rule content cho kết quả tương đương
    Cho tôi tạo rule với content JSON phức tạp
    Khi tôi lấy rule vừa tạo
    Thì content trả về tương đương content đã gửi

  # Property 29: Ruleset Write Blocking — LOCKED → 409
  Tình huống: Tạo Rule trên Ruleset LOCKED bị reject 409
    Khi tôi tạo rule trên ruleset LOCKED "LockedRS" version "01.01"
    Thì response status là 409
    Và response body chứa trường "error"

  # Property 29: Ruleset Write Blocking — seeded LOCKED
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
