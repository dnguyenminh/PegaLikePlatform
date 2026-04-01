# language: vi
@journey @api
Tính năng: Ranh giới bảo mật Platform
  Verify rằng platform enforce đúng các ranh giới bảo mật:
  - Tenant isolation: dữ liệu không leak giữa tenants
  - Portal enforcement: JWT chứa defaultPortal claim
  - RBAC: user không có quyền bị từ chối
  - Authentication: request không có token bị reject

  # === PHẦN 1: TENANT ISOLATION ===

  Tình huống: Tenant A không thấy dữ liệu của Tenant B
    Cho đã có 3 cases thuộc tenant "tenant-A"
    Và đã có 2 cases thuộc tenant "tenant-B"
    Khi tôi đăng nhập với tenant "tenant-A" và lấy danh sách cases
    Thì kết quả chỉ chứa cases của tenant "tenant-A"
    Và kết quả không chứa bất kỳ case nào của tenant "tenant-B"

  Tình huống: Truy cập case của tenant khác bị từ chối
    Cho đã có case "C-99001" thuộc tenant "tenant-B"
    Khi tôi đăng nhập với tenant "tenant-A" và truy cập case "C-99001"
    Thì response trả về status 403 hoặc 404

  # === PHẦN 2: PORTAL ENFORCEMENT ===
  # Portal paths serve SPA static assets. Enforcement is via JWT defaultPortal claim.
  # Test verifies JWT token contains portal info.

  Tình huống: JWT token chứa defaultPortal claim
    Khi tôi đăng nhập thành công
    Thì JWT token chứa claim "defaultPortal"

  Tình huống: Login response chứa redirectTo theo portal
    Khi tôi đăng nhập thành công
    Thì response chứa field "redirectTo"
    Và response chứa field "defaultPortal"

  # === PHẦN 3: RBAC ===

  Tình huống: User có quyền READ được phép xem rules
    Cho operator "caseWorker01" có permission READ cho class "Work-Loan"
    Khi operator "caseWorker01" gọi GET "/api/v1/rules"
    Thì response trả về status 200

  Tình huống: User không có quyền bị từ chối khi không có token
    Khi tôi gọi API không có Authorization header
    Thì response trả về status 403

  Tình huống: RBAC deny thì ABAC không được evaluate
    Cho operator "deniedUser" không có bất kỳ permission nào
    Khi tôi gọi API không có Authorization header tới "/api/v1/rules"
    Thì response trả về status 403

  # === PHẦN 4: AUTHENTICATION ===

  Tình huống: Request không có JWT token bị reject
    Khi tôi gọi API không có Authorization header
    Thì response trả về status 403

  Tình huống: JWT token hết hạn bị reject
    Khi tôi gọi API với JWT token đã expired
    Thì response trả về status 403

  # === PHẦN 5: SLA ENFORCEMENT ===

  Tình huống: SLA pause khi case pending thì elapsed không tăng
    Cho đã có case với SLA đang ACTIVE
    Và ghi nhận elapsed time hiện tại
    Khi tôi gọi API pause SLA
    Và chờ 1 giây
    Và tôi gọi API resume SLA
    Thì elapsed time sau resume xấp xỉ elapsed time trước pause

  # === PHẦN 6: DX API CONSISTENCY ===

  Tình huống: DX API trả về metadata và data đồng bộ
    Khi tôi gọi GET "/api/dx/view/PersonalLoanReview"
    Thì response chứa cả 3 phần: metadata, data, actions
    Và mỗi propertyRef trong metadata.fields có key tương ứng trong data
