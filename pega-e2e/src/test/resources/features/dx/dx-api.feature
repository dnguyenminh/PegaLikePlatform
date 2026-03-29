# language: vi
@api @dx
Tính năng: Constellation DX API
  Là một BPM Platform
  Tôi muốn DX API trả về metadata + data + actions đồng bộ
  Để frontend render UI chính xác

  # Property 30: DX API Metadata-Data Consistency
  Tình huống: GET view trả về đầy đủ metadata, data, actions
    Cho hệ thống đã có view "PersonalLoanReview" cho case type "Work-Loan-PersonalLoan"
    Khi tôi gọi GET /api/dx/view/PersonalLoanReview
    Thì response chứa "metadata" với sections và fields
    Và response chứa "data" map
    Và response chứa "actions" list
    Và mỗi propertyRef trong metadata có key tương ứng trong data

  Tình huống: POST submit form trả về next view
    Cho tôi đã tạo case và có assignment đang mở
    Khi tôi submit form qua DX API với action "Submit" và data:
      | field        | value          |
      | CustomerName | Nguyen Van A   |
      | LoanAmount   | 500000000      |
    Thì response chứa next view metadata
    Và case data đã được cập nhật

  Tình huống: DX API trả về actions phù hợp với flow context
    Cho case đang ở stage "Thẩm Định" với flow action Approve/Reject
    Khi tôi gọi GET /api/dx/view cho case
    Thì actions chứa "Phê Duyệt" và "Từ Chối"
