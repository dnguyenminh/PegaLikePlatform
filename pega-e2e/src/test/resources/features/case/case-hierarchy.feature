# language: vi
@api @case
Tính năng: Case Hierarchy — Parent/Child, SpinOff
  Là một BPM Platform
  Tôi muốn quản lý quan hệ giữa các cases

  Tình huống: Tạo child case từ parent case
    Cho tôi đã tạo parent case "C-10001"
    Khi flow tạo child case với caseType "Work-Loan-Document"
    Thì child case có parentCaseId = "C-10001"

  Tình huống: Parent resolved → child cases bị cancel
    Cho parent case "C-10001" có 2 child cases chưa resolved
    Khi tôi resolve parent case
    Thì tất cả child cases chưa resolved bị cancel

  Tình huống: SpinOff case độc lập
    Cho tôi đã tạo case "C-10001"
    Khi tôi spinoff case mới từ "C-10001"
    Thì spinoff case tồn tại độc lập
    Và resolve "C-10001" KHÔNG ảnh hưởng spinoff case
