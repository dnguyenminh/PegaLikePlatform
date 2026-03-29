# language: vi
@api @devops
Tính năng: DevOps — RAP, Branch, Guardrail
  Là một BPM Platform
  Tôi muốn package, import/export applications và quản lý branches

  # RAP Export/Import
  Tình huống: Export Ruleset thành RAP file
    Cho hệ thống đã có Ruleset "LoanApp" version "01.01"
    Khi tôi export RAP cho Ruleset "LoanApp:01.01"
    Thì response trả về ZIP file chứa JSON rules

  Tình huống: Validate RAP trước khi import
    Cho tôi có RAP file hợp lệ
    Khi tôi validate RAP file
    Thì validation result không có errors

  Tình huống: Import RAP file vào hệ thống
    Cho tôi có RAP file đã validate
    Khi tôi import RAP file
    Thì response chứa rulesImported count
    Và rules từ RAP có trong hệ thống

  Tình huống: Import RAP detect conflicts
    Cho hệ thống đã có rule "ExistingRule" version "01.01.01"
    Và RAP file chứa rule "ExistingRule" version "01.01.01" khác content
    Khi tôi import RAP file
    Thì response chứa conflicts list

  # Branch Ruleset
  Tình huống: Branch Ruleset shadow base rule
    Cho có base rule "MyFlow" trong Ruleset "LoanApp:01.01"
    Và có modified rule "MyFlow" trong Branch Ruleset "LoanApp:01.01-FEAT-123"
    Khi user đang trong branch context "FEAT-123"
    Thì resolve rule trả về version từ Branch Ruleset

  # Guardrail scanning
  Tình huống: Guardrail detect naming convention violation
    Cho RAP file chứa rule với tên không đúng convention
    Khi tôi validate RAP file
    Thì validation result chứa guardrail warning về naming
