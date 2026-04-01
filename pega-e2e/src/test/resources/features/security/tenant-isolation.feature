# language: vi
@api @security
Tính năng: Tenant Data Isolation
  Là một multi-tenant BPM Platform
  Tôi muốn đảm bảo dữ liệu giữa các tenant được cách ly hoàn toàn
  Để ngăn chặn cross-tenant data leakage

  # Property 25: Query trong tenant-A context chỉ trả về tenant-A data
  Tình huống: Query trong context tenant A chỉ trả về data tenant A
    Cho đã có 3 cases thuộc tenant "TENANT_A"
    Và đã có 2 cases thuộc tenant "TENANT_B"
    Khi tôi đăng nhập với tenant "TENANT_A" và lấy danh sách cases
    Thì kết quả chỉ chứa cases của tenant "TENANT_A"
    Và kết quả không chứa bất kỳ case nào của tenant "TENANT_B"

  # Property 25: Cross-tenant access bị chặn 403
  Tình huống: Cross-tenant access bị chặn với 403
    Cho đã có case "C-99001" thuộc tenant "TENANT_B"
    Khi tôi đăng nhập với tenant "TENANT_A" và truy cập case "C-99001"
    Thì response trả về status 403 hoặc 404

  # QA-2: Tenant A tạo case — tenant B không thấy
  Tình huống: Case tạo bởi tenant A không hiển thị cho tenant B
    Cho đã có 3 cases thuộc tenant "TENANT_A"
    Khi tôi đăng nhập với tenant "TENANT_B" và lấy danh sách cases
    Thì kết quả không chứa bất kỳ case nào của tenant "TENANT_A"

  # QA-2: Tenant B truy cập rules của tenant A bị chặn
  Tình huống: Tenant B không thể truy cập rules của tenant A
    Cho đã có 3 cases thuộc tenant "TENANT_A"
    Và đã có 2 cases thuộc tenant "TENANT_B"
    Khi tôi đăng nhập với tenant "TENANT_B" và truy cập case "C-99001"
    Thì response trả về status 403 hoặc 404
