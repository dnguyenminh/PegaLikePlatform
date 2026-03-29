# language: vi
@api @security
Tính năng: ABAC, SSO, và Access Group
  Là một BPM Platform
  Tôi muốn kiểm soát quyền truy cập chi tiết theo attributes và SSO

  # ABAC — Property-level masking
  Tình huống: ABAC mask property ALL_ASTERISKS
    Cho operator "junior01" có ABAC policy mask ".Customer.SSN" với strategy ALL_ASTERISKS
    Khi operator "junior01" lấy case data
    Thì field "Customer.SSN" hiển thị "****"

  Tình huống: ABAC mask property PARTIAL_MASK
    Cho operator "support01" có ABAC policy mask ".Customer.Phone" với strategy PARTIAL_MASK
    Khi operator "support01" lấy case data
    Thì field "Customer.Phone" hiển thị "09***678"

  Tình huống: ABAC HIDE property hoàn toàn
    Cho operator "external01" có ABAC policy HIDE ".Customer.Salary"
    Khi operator "external01" lấy case data
    Thì field "Customer.Salary" không có trong response

  # ABAC — Attribute conditions
  Tình huống: Subject attribute condition — department match
    Cho ABAC policy yêu cầu operator.department == "IT"
    Khi operator thuộc department "IT" truy cập
    Thì access được ALLOW
    Khi operator thuộc department "HR" truy cập
    Thì access bị DENY

  Tình huống: Environment attribute condition — business hours
    Cho ABAC policy yêu cầu time.hour >= 8 AND time.hour <= 17
    Khi request trong business hours
    Thì access được ALLOW

  # Access Group switching
  Tình huống: Operator chuyển Access Group
    Cho operator "admin01" thuộc 2 Access Groups: "MyApp:Workers" và "MyApp:Managers"
    Khi operator chuyển sang Access Group "MyApp:Managers"
    Thì operator có permissions của "MyApp:Managers"
    Và ruleset stack thay đổi theo Access Group mới

  # Access Deny rules
  Tình huống: Access Deny rule chặn tuyệt đối
    Cho có Access Deny rule cho class "Work-Loan-Confidential"
    Khi bất kỳ operator nào truy cập class đó
    Thì response status là 403 bất kể role

  # Row-level security
  Tình huống: Row-level security filter theo department
    Cho operator thuộc department "Lending"
    Và có cases thuộc department "Lending" và "Insurance"
    Khi operator query cases
    Thì chỉ trả về cases thuộc department "Lending"
