# language: vi
@api @dx
Tính năng: Constellation DX API — Metadata, Data, Actions
  Là một BPM Platform
  Tôi muốn DX API trả về metadata + data + actions đồng bộ
  Để frontend render UI chính xác

  # ═══ GET view trả về 3 phần ═══

  Tình huống: GET /api/dx/view/{name} trả về metadata, data, actions
    Cho hệ thống đã có view "PersonalLoanReview" cho case type "Work-Loan-PersonalLoan"
    Khi tôi gọi GET /api/dx/view/PersonalLoanReview
    Thì response chứa "metadata" với sections và fields
    Và response chứa "data" map
    Và response chứa "actions" list

  # ═══ propertyRef consistency ═══

  Tình huống: Mỗi propertyRef trong metadata có key tương ứng trong data map
    Cho hệ thống đã có view "PersonalLoanReview" cho case type "Work-Loan-PersonalLoan"
    Khi tôi gọi GET /api/dx/view/PersonalLoanReview
    Thì mỗi propertyRef trong metadata.fields có key tương ứng trong data

  Tình huống: DX view cho case cụ thể trả về metadata, data, actions đồng bộ
    Cho tôi đã tạo case DX và có assignment đang mở
    Khi tôi gọi GET /api/dx/view/PersonalLoanReview với caseId
    Thì response chứa cả 3 phần: metadata, data, actions
    Và mỗi propertyRef trong metadata.fields có key tương ứng trong data

  # ═══ POST submit form trả về next view ═══

  Tình huống: POST /api/dx/case/{id}/view submit form và trả về next view
    Cho tôi đã tạo case DX và có assignment đang mở
    Khi tôi gọi POST /api/dx/case/{caseId}/view với action "Submit" và data:
      | field        | value          |
      | CustomerName | Nguyen Van A   |
      | LoanAmount   | 500000000      |
    Thì response status là 200 hoặc 201
    Và response chứa next view metadata hoặc confirmation

  Tình huống: POST submit cập nhật case data thành công
    Cho tôi đã tạo case DX và có assignment đang mở
    Khi tôi gọi POST /api/dx/case/{caseId}/view với action "Submit" và data:
      | field        | value          |
      | CustomerName | Tran Thi B     |
      | LoanAmount   | 200000000      |
    Thì response status là 200 hoặc 201
    Khi tôi lấy case data hiện tại
    Thì case data chứa field "CustomerName" với giá trị "Tran Thi B"

  # ═══ DX API actions phù hợp flow context ═══

  Tình huống: DX API trả về actions phù hợp với stage hiện tại
    Cho case đang ở stage "Thẩm Định" với flow action Approve/Reject
    Khi tôi gọi GET /api/dx/view cho case
    Thì actions chứa "Phê Duyệt" và "Từ Chối"
