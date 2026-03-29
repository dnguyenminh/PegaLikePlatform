# language: vi
@api @case
Tính năng: Assignment Actions (Claim, Release, Delegate, Transfer)
  Là một operator BPM Platform
  Tôi muốn claim, release, delegate, transfer assignments
  Để linh hoạt phân công công việc theo Pega Assignment model

  Bối cảnh:
    Cho hệ thống đã có CaseType "Work-Loan-PersonalLoan"

  # Pega KB: Assignment có 5 actions — Claim, Release, Delegate, Transfer, Complete
  Tình huống: Claim assignment từ workbasket về worklist cá nhân
    Cho có assignment trong workbasket "LoanProcessing"
    Và tôi đã đăng nhập là operator "operator001"
    Khi tôi claim assignment từ workbasket
    Thì assignment có assigned_to là "operator001"
    Và assignment không còn trong workbasket "LoanProcessing"

  Tình huống: Release assignment từ worklist về workbasket
    Cho có assignment gán cho "operator001" từ workbasket "LoanProcessing"
    Khi operator "operator001" release assignment
    Thì assignment có assigned_to là null
    Và assignment nằm trong workbasket "LoanProcessing"

  Tình huống: Delegate assignment cho operator khác
    Cho có assignment OPEN gán cho "operator001"
    Khi operator "operator001" delegate assignment cho "operator002"
    Thì assignment có assigned_to là "operator002"
    Và audit trail chứa event "assignment.delegated"

  Tình huống: Transfer assignment sang work queue khác
    Cho có assignment trong workbasket "LoanProcessing"
    Khi tôi transfer assignment sang workbasket "ApprovalQueue"
    Thì assignment nằm trong workbasket "ApprovalQueue"
    Và assignment không còn trong workbasket "LoanProcessing"

  Tình huống: Không thể claim assignment đã được claim bởi người khác
    Cho có assignment đã được claim bởi "operator001"
    Khi operator "operator002" cố claim assignment đó
    Thì response status là 409
