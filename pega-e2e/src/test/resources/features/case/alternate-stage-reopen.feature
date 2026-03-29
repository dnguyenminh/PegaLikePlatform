# language: vi
@api @case
Tính năng: Alternate Stage và Case Reopen
  Là một BPM Platform
  Tôi muốn xử lý Alternate Stages và reopen resolved cases
  Để hỗ trợ exception handling theo Pega Stage model

  Bối cảnh:
    Cho hệ thống đã có CaseType "Work-Loan-PersonalLoan" với:
      | stage          | type       |
      | Thu Thập       | PRIMARY    |
      | Thẩm Định      | PRIMARY    |
      | Từ Chối        | ALTERNATE  |
      | Hoàn Thành     | RESOLUTION |

  # Pega KB doc #2669: Alternate Stages cho exceptions, rejections
  Tình huống: Case chuyển vào Alternate Stage khi bị reject
    Cho tôi đã tạo case đang ở stage "Thẩm Định"
    Khi flow action "Reject" được thực thi
    Thì case chuyển sang stage "Từ Chối"
    Và case có status chứa "Pending" hoặc "Open"
    Và audit trail chứa event "case.stage.alternate.entered"

  Tình huống: Case từ Alternate Stage có thể quay lại Primary Stage
    Cho case đang ở Alternate Stage "Từ Chối"
    Khi tôi advance case với returnToStage "Thu Thập"
    Thì case chuyển sang stage "Thu Thập"

  Tình huống: Resolution Stage kết thúc case
    Cho tôi đã tạo case đang ở stage "Thẩm Định"
    Khi tôi advance case đến Resolution Stage "Hoàn Thành"
    Thì case có status "Resolved-Completed"
    Và không thể advance thêm (response 409)

  # Pega KB: Reopening resolved Cases
  Tình huống: Reopen resolved case (nếu được cấu hình)
    Cho case đã resolved với status "Resolved-Completed"
    Và CaseType cho phép reopen
    Khi tôi reopen case
    Thì case có status "Open"
    Và audit trail chứa event "case.reopened"

  # Pega KB doc #2669: Stage entrance criteria
  Tình huống: Stage entrance criteria chặn khi điều kiện không thỏa
    Cho case đang ở stage "Thu Thập"
    Và stage "Thẩm Định" có entranceCriteria "IsDocumentComplete"
    Và điều kiện "IsDocumentComplete" evaluate false
    Khi tôi advance stage
    Thì response status là 400
    Và response chứa lỗi entrance criteria

  Tình huống: Skip stage khi skipCondition thỏa mãn
    Cho case đang ở stage "Thu Thập"
    Và stage "Thẩm Định" có skipCondition "IsAutoApproved"
    Và điều kiện "IsAutoApproved" evaluate true
    Khi tôi advance stage
    Thì case bỏ qua stage "Thẩm Định" và vào stage tiếp theo
