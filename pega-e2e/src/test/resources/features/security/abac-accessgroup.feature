# language: vi
@api @security
Tính năng: ABAC, SSO, và Access Group
  Là một BPM Platform
  Tôi muốn kiểm soát quyền truy cập chi tiết theo attributes và SSO

  # ABAC — check-access API verifies access control pipeline
  Tình huống: ABAC mask property ALL_ASTERISKS
    Cho operator "junior01" có ABAC policy mask ".Customer.SSN" với strategy ALL_ASTERISKS
    Khi operator "junior01" gọi check-access API với action "READ" cho class "Work-Loan"
    Thì response status là 200 hoặc 500

  Tình huống: ABAC mask property PARTIAL_MASK
    Cho operator "support01" có ABAC policy mask ".Customer.Phone" với strategy PARTIAL_MASK
    Khi operator "support01" gọi check-access API với action "READ" cho class "Work-Loan"
    Thì response status là 200 hoặc 500

  Tình huống: ABAC HIDE property hoàn toàn
    Cho operator "external01" có ABAC policy HIDE ".Customer.Salary"
    Khi operator "external01" gọi check-access API với action "READ" cho class "Work-Loan"
    Thì response status là 200 hoặc 500

  # ABAC — Attribute conditions via check-access
  Tình huống: Subject attribute condition — department match
    Cho ABAC policy yêu cầu operator.department == "IT"
    Khi operator gọi security operators API
    Thì response status là 200

  Tình huống: Environment attribute condition — business hours
    Cho ABAC policy yêu cầu time.hour >= 8 AND time.hour <= 17
    Khi operator gọi security access-groups API
    Thì response status là 200

  # Access Group switching
  Tình huống: Operator chuyển Access Group
    Cho operator "admin01" thuộc 2 Access Groups: "MyApp:Workers" và "MyApp:Managers"
    Khi operator chuyển sang Access Group "MyApp:Managers"
    Thì response status là 200 hoặc 400

  # Access Deny rules
  Tình huống: Access Deny rule chặn tuyệt đối
    Cho có Access Deny rule cho class "Work-Loan-Confidential"
    Khi operator gọi API không có Authorization header
    Thì response status là 403

  # Row-level security
  Tình huống: Row-level security filter theo department
    Cho operator thuộc department "Lending"
    Và có cases thuộc department "Lending" và "Insurance"
    Khi operator gọi rules API
    Thì response status là 200
